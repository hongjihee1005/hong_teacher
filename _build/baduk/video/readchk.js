// 자막 읽는 시간 점검: 자막마다 (글자 수(띄어쓰기 포함) ÷ 4 + 1.5)초 이상 보이는지. node readchk.js ep2 ep5 …
global.window = {};
var eps = process.argv.slice(2), bad = 0;
eps.forEach(function (e) {
  delete window.EP; delete require.cache[require.resolve('./' + e + '.js')]; require('./' + e + '.js');
  var t = 0, n = 0;
  window.EP.beats.forEach(function (b) {
    if (!b.card) {
      var caps = [[0, b.text]];
      (b.steps || []).forEach(function (s) { if (s.text) caps.push([s.at, s.text]); });
      caps.sort(function (x, y) { return x[0] - y[0]; });
      caps.forEach(function (c, i) {
        var end = i + 1 < caps.length ? caps[i + 1][0] : b.dur, txt = (c[1] || '').replace(/<[^>]+>/g, ''), need = txt.length / 4 + 1.5;
        if (end - c[0] < need - 0.01) { n++; console.log(e + ' ' + (t + c[0]).toFixed(1) + 's  보임 ' + (end - c[0]).toFixed(1) + '초 / 필요 ' + need.toFixed(1) + '초  ' + txt); }
      });
    }
    t += b.dur;
  });
  console.log(e + ': 짧은 자막 ' + n + '개 · 전체 ' + t + '초'); bad += n;
});
process.exitCode = bad ? 1 : 0;
