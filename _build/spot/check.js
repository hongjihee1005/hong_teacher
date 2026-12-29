/* 점검: node _build/spot/check.js → 540개 모두 다른 곳 개수·실제로 달라졌는지·겹침·누르기 판정·중복 확인 */
var SD = require('./spot.js'), bad = 0, seen = {}, dup = 0, out = [];
function no(t) { bad++; if (bad < 40) console.log(t) }
for (var g = 1; g <= 6; g++) {
  var S = SD.specs(g), ns = [], ob = []; if (S.length !== 90) no('개수 ' + g);
  S.forEach(function (s, i) {
    var m = SD.make(s), id = g + '학년 ' + (i + 1) + '번 ' + m.th.name + ' ';
    if (m.D.length !== s.n) no(id + '다른 곳 ' + m.D.length + '/' + s.n);
    if (m.scene) {   /* 이야기 장면: 바꾼 값마다 그림이 실제로 달라지고, 다 되돌리면 왼쪽 그림과 똑같은지 */
      var base = SD.draw(m, m.st), all = SD.draw(m, m.SR), gs = {}; if (/NaN|undefined/.test(base + all)) no(id + '그림 값 오류');
      if (SD.draw(m, Object.assign({}, m.SR, m.D.reduce(function (o, d) { Object.keys(d.set).forEach(function (k) { o[k] = m.st[k] }); return o }, {}))) !== base) no(id + '정답 아닌 곳이 다름');
      m.D.forEach(function (d, a) {
        if (gs[d.k]) no(id + '한 물건을 두 번 바꿈 ' + d.n); gs[d.k] = 1;
        if (SD.draw(m, Object.assign({}, m.st, d.set)) === base) no(id + '바뀌지 않음 ' + d.n);
        d.at.forEach(function (p) { if (SD.hit(m, p[0], p[1]) !== a) no(id + '누르기 판정 ' + d.n); if (p[0] < 3 || p[0] > 397 || p[1] < 3 || p[1] > 297) no(id + '그림 밖 ' + d.n) });
      });
      var sk = m.th.name + base; if (seen[sk]) dup++; seen[sk] = 1; ns.push(m.D.length); return;
    }
    m.D.forEach(function (d, a) {
      if (d.kind !== 'add' && SD.objSvg(m.L[d.idx]) === SD.objSvg(m.R[d.idx])) no(id + '바뀌지 않음 ' + d.kind);
      d.at.forEach(function (p) { if (SD.hit(m, p[0], p[1]) !== a) no(id + '누르기 판정 ' + d.kind + ' ' + d.k) });
      if (d.at[0][2] * d.at[0][3] < 40) no(id + '너무 작음 ' + d.k);
    });
    m.L.forEach(function (o, k) { if (!m.D.some(function (d) { return d.idx === k }) && SD.objSvg(o) !== SD.objSvg(m.R[k])) no(id + '정답 아닌 곳이 다름') });
    [m.L, m.R].forEach(function (A) { A = A.filter(function (o) { return !o.gone }); A.forEach(function (o, a) {
      if (o.x - o.w / 2 < 0 || o.x + o.w / 2 > 400 || o.y - o.h < -1 || o.y > 300) no(id + '그림 밖 ' + o.k);
      A.forEach(function (q, b) { if (b > a && Math.abs(o.x - q.x) < (o.w + q.w) / 2 && o.y - o.h < q.y && q.y - q.h < o.y) no(id + '겹침 ' + o.k + ' ' + q.k) }) }) });
    var key = m.th.name + JSON.stringify(m.L.map(function (o) { return [o.k, Math.round(o.x / 8), o.y] })); if (seen[key]) dup++; seen[key] = 1; ns.push(m.D.length); ob.push(m.L.length);
  });
  out.push(g + '학년: 다른 곳 ' + ns[0] + '~' + ns[29] + ' | ' + ns[30] + '~' + ns[59] + ' | ' + ns[60] + '~' + ns[89] + ', 물건 ' + Math.min.apply(0, ob) + '~' + Math.max.apply(0, ob));
}
console.log(out.join('\n')); console.log('틀린 그림 점검: 540개, 문제 ' + bad + '개, 중복 ' + dup + '개');
process.exit(bad || dup ? 1 : 0);
