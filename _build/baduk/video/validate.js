/* 바둑 개념 돋보기 — 장면 검사: node validate.js ep2 [ep3 …]
   각 판 장면을 go.js로 두어 보며 ① 놓은 돌이 규칙에 맞는지(패 포함, illegal:true면 '둘 수 없음'이어야 함)
   ② 실제로 따낸 돌 = cap 목록 ③ libs/libs2에 of:'점'(of2)이 있으면 그 덩어리의 활로와 같은지 ④ 점 이름이 판 안인지 */
var fs = require('fs'), path = require('path'), vm = require('vm');
var ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../go.js'), 'utf8'), ctx);
var GO = ctx.window.GO, bad = 0;
process.argv.slice(2).forEach(function (ep) {
  var c2 = { window: {} }; vm.createContext(c2);
  vm.runInContext(fs.readFileSync(path.join(__dirname, ep + '.js'), 'utf8'), c2);
  var E = c2.window.EP, T = 0;
  E.beats.forEach(function (b, bi) {
    var where = ep + ' 장면 ' + (bi + 1) + ' (' + T + '초)'; T += b.dur;
    function err(m) { bad++; console.log('[문제] ' + where + ': ' + m); }
    if (b.card) return;
    var n = b.n || 7, p = []; for (var i = 0; i < n * n; i++) p.push('.');
    function ok(k) { if (!/^[a-hj-t]\d+$/.test(k)) { err('점 이름 ' + k); return false; } var x = 'abcdefghjklmnopqrst'.indexOf(k[0]), y = +k.slice(1); if (x >= n || y < 1 || y > n) { err('판 밖 ' + k); return false; } return true; }
    function I(k) { return GO.idx(k, n); }
    (b.stones || []).forEach(function (s) { if (ok(s[0])) { if (p[I(s[0])] !== '.') err('겹친 돌 ' + s[0]); p[I(s[0])] = s[1]; } });
    GO.groups && GO.groups(p, n).forEach(function (g) { if (!g.lib.length) err('처음부터 활로 0인 돌 ' + GO.name(g.st[0], n)); });
    var steps = (b.steps || []).map(function (s, k) { return { s: s, k: k }; }).sort(function (a, c) { return a.s.at - c.s.at || a.k - c.k; });
    var ko = b.ko !== undefined ? I(b.ko) : -1, pend = null;
    steps.forEach(function (o) {
      var s = o.s;
      ['libs', 'libs2', 'xs', 'unlib', 'ring', 'remove', 'cap'].forEach(function (f) { if (Array.isArray(s[f])) s[f].forEach(ok); });
      if (s.marks) Object.keys(s.marks).forEach(ok); if (s.addMarks) Object.keys(s.addMarks).forEach(ok);
      if (s.cap) { var want = s.cap.map(I).sort(function (a, c) { return a - c; }).join(); if (!pend || pend.join() !== want) err('cap ' + s.cap.join(',') + ' ≠ 실제 따낸 돌 ' + (pend ? pend.map(function (i) { return GO.name(i, n); }).join(',') : '없음')); pend = null; }
      if (s.remove) s.remove.forEach(function (k) { p[I(k)] = '.'; });
      if (s.put && ok(s.put[0])) {
        if (pend) err('따낸 돌 ' + pend.map(function (i) { return GO.name(i, n); }).join(',') + '을 cap으로 들어내지 않음');
        var r = GO.play(p, n, I(s.put[0]), s.put[1], ko);
        if (s.illegal) { if (!r.err) err(s.put[0] + '는 둘 수 있는 점인데 illegal로 적음'); else if (s.illegal !== true && s.illegal !== r.err) err(s.put[0] + ' 금지 까닭 ' + r.err + ' ≠ ' + s.illegal); p[I(s.put[0])] = s.put[1]; }
        else if (r.err) err(s.put[0] + ' 둘 수 없음(' + r.err + ')');
        else { p = r.p; p[I(s.put[0])] = '.'; p[I(s.put[0])] = s.put[1]; ko = r.ko; pend = r.cap.length ? r.cap : null;
          /* 화면은 cap 단계 전까지 따낸 돌을 보여 주므로 판 상태는 cap 때 반영: 여기서는 미리 지움 */ }
      }
      [['libs', 'of'], ['libs2', 'of2']].forEach(function (f) {
        if (s[f[1]] && s[f[0]]) { var real = GO.libs(p, n, I(s[f[1]])).map(function (i) { return GO.name(i, n); }).sort().join(), got = s[f[0]].slice().sort().join(); if (real !== got) err(f[0] + ' (' + s[f[1]] + ') ' + got + ' ≠ 실제 ' + real); }
      });
    });
    if (pend) err('따낸 돌 ' + pend.map(function (i) { return GO.name(i, n); }).join(',') + '을 cap으로 들어내지 않음');
  });
  console.log(ep + ': ' + E.beats.length + '장면 · ' + T + '초');
});
if (bad) { console.log('문제 ' + bad + '곳'); process.exit(1); } else console.log('문제 없음');
