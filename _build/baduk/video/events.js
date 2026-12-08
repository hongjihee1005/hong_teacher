// 대본에서 소리 낼 때를 뽑아 JSON으로: node events.js ep3 → {dur, ev:[[초, 종류], …]}
// 종류: card(소제목 카드) · stone(돌 놓기) · capture(따내기) · nope(놓을 수 없는 곳) · label(단수! 같은 이름표)
//       tick(생각할 시간 1초마다) · ding(생각할 시간 끝)
global.window = {};
var e = process.argv[2];
require('./' + e + '.js');
var t = 0, ev = [];
window.EP.beats.forEach(function (b, bi) {
  if (b.card) { if (bi > 0) ev.push([t + .05, 'card']); }
  else {
    (b.steps || []).forEach(function (s) {
      if (s.put) { ev.push([t + s.at, 'stone']); if (s.illegal) ev.push([t + s.at + .18, 'nope']); }
      if (s.cap && s.cap.length) ev.push([t + s.at + .08, 'capture']);
      if (s.label) ev.push([t + s.at, 'label']);
    });
    if (b.think) { for (var i = 0; i < b.think.sec; i++) ev.push([t + b.think.at + i, 'tick']); ev.push([t + b.think.at + b.think.sec, 'ding']); }
  }
  t += b.dur;
});
ev.sort(function (a, c) { return a[0] - c[0]; });
process.stdout.write(JSON.stringify({ ep: e, dur: t, ev: ev }));
