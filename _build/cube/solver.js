/* 루빅스 큐브 학습관 — 처음 맞추기 방법 도우미(window.CSOLVE)
   흰 면 아래·노란 면 위로 들고, 단계마다 배운 공식(묶음)만 써서 다음 단계까지 가는 가장 짧은 차례를 찾음.
   단계: petals 흰 꽃 → cross 흰 십자 → c1 1층 꼭짓점 → mid 2층 모서리 → ycross 노란 십자 → yface 노란 면 → ucorn 3층 꼭짓점 자리 → uedge 3층 모서리 자리 */
(function (G) {
  'use strict';
  var C = G.CUBE, CHK = C.CHK;
  /* 공식(맞추기 방법에서 쓰는 이름과 기호) */
  var ALG = {
    sexy: "R U R' U'",
    rin: "U R U' R' U' F' U F",   /* 2층 오른쪽으로 넣기 */
    lin: "U' L' U L U F U' F'",   /* 2층 왼쪽으로 넣기 */
    ycross: "F R U R' U' F'",
    sune: "R U R' U R U2 R'",
    aperm: "R' F R' B2 R F' R' B2 R2", /* 3층 꼭짓점 자리(맞는 두 꼭짓점을 뒤에) */
    uperm: "R U' R U R U R U' R' U' R2", /* 3층 모서리 자리(맞는 줄을 뒤에) */
    uperm2: "R2 U R U R' U' R' U' R' U R'"
  };
  var NAME = { sexy: '오른손 공식', rin: '오른쪽으로 넣기', lin: '왼쪽으로 넣기', ycross: '노란 십자 공식', sune: '노란 면 공식', aperm: '꼭짓점 자리 공식', uperm: '모서리 자리 공식', uperm2: '모서리 자리 공식(반대 방향)' };
  /* 큐브를 돌려 잡기(y) 뒤 공식 = 같은 공식을 다른 면을 앞으로 해서 하기 */
  var YS = ['', 'y', 'y2', "y'"];
  function macro(id, yk) { var a = (yk ? YS[yk] + ' ' : '') + ALG[id] + (yk ? ' ' + C.inv(YS[yk].indexOf('2') > 0 ? 'y2' : YS[yk]) : ''); return { id: id, y: yk, alg: a, p: C.compose(a) }; }
  /* y로 잡은 뒤 공식을 하고 다시 원래대로 돌려 잡는 것과 같음 — 화면에 보여 줄 때는 '○ 면을 앞으로' */
  var UM = ['U', "U'", 'U2'].map(function (m) { return { id: 'u', mv: m, alg: m, p: C.compose(m) }; });
  var FACE18 = []; 'UDRLFB'.split('').forEach(function (f) { ['', "'", '2'].forEach(function (s) { FACE18.push({ id: 'mv', mv: f + s, alg: f + s, p: C.compose(f + s) }); }); });
  function ys(id) { return [0, 1, 2, 3].map(function (k) { return macro(id, k); }); }
  /* 단계 정의: done(st) 끝났는지, score(st) 나아간 정도, keep(st, st0) 앞 단계 지킴, moves 쓸 묶음, depth 최대 깊이 */
  var STAGES = [
    { id: 'petals', name: '흰 꽃', need: function (st) { return CHK.petals(st) + CHK.cross(st) < 4 && CHK.cross(st) < 4; },
      score: function (st) { return CHK.petals(st) + CHK.cross(st); }, moves: FACE18, depth: 5, one: true },
    { id: 'cross', name: '흰 십자', need: function (st) { return CHK.cross(st) < 4; }, score: function (st) { return CHK.cross(st); },
      keep: function (st) { return CHK.petals(st) + CHK.cross(st) === 4; },
      moves: UM.concat(['F2', 'R2', 'B2', 'L2'].map(function (m) { return { id: 'mv', mv: m, alg: m, p: C.compose(m) }; })), depth: 2, one: true },
    { id: 'c1', name: '1층 꼭짓점', need: function (st) { return CHK.c1(st) < 4; }, score: function (st) { return CHK.c1(st); },
      keep: function (st) { return CHK.cross(st) === 4; }, moves: UM.concat(ys('sexy')), depth: 7, one: true },
    { id: 'mid', name: '2층 모서리', need: function (st) { return CHK.mid(st) < 4; }, score: function (st) { return CHK.mid(st); },
      keep: function (st) { return CHK.cross(st) === 4 && CHK.c1(st) === 4; }, moves: UM.concat(ys('rin'), ys('lin')), depth: 4, one: true },
    { id: 'ycross', name: '노란 십자', need: function (st) { return CHK.ycross(st) < 4; }, score: function (st) { return CHK.ycross(st) === 4 ? 4 : 0; },
      moves: UM.concat(ys('ycross')), depth: 4 },
    { id: 'yface', name: '노란 면', need: function (st) { return CHK.yface(st) < 9; }, score: function (st) { return CHK.yface(st) === 9 ? 9 : 0; },
      moves: UM.concat(ys('sune')), depth: 5 },
    { id: 'ucorn', name: '3층 꼭짓점 자리', need: function (st) { return C.uCornersPlaced(st) < 4; }, score: function (st) { return C.uCornersPlaced(st) === 4 ? 4 : 0; },
      moves: UM.concat(ys('aperm')), depth: 4 },
    { id: 'uedge', name: '3층 모서리 자리', need: function (st) { return !C.isSolved(st); }, score: function (st) { return C.isSolved(st) ? 1 : 0; },
      moves: UM.concat(ys('uperm'), ys('uperm2')), depth: 4 }
  ];
  /* 앞 단계를 지키는지(끝난 단계는 그대로 남아야 함) */
  function before(st, si) {
    for (var i = 0; i < si; i++) { var s = STAGES[i]; if (s.id === 'petals') continue; if (s.need(st)) return false; }
    return true;
  }
  function stageOf(st) { for (var i = 0; i < STAGES.length; i++) if (STAGES[i].need(st)) return i; return STAGES.length; }
  /* 너비 우선: 지금 단계 점수가 오르고(또는 끝나고) 앞 단계를 지키는 가장 짧은 묶음 차례 */
  function search(st, si, opt) {
    var S = STAGES[si], base = S.score(st), goal = function (x) { return (S.one ? S.score(x) > base : !S.need(x)) && before(x, si) && (!S.keep || S.keep(x) || !S.need(x)); };
    if (goal(st)) return [];
    var depth = (opt && opt.depth) || S.depth, seen = {}, fr = [{ s: st, path: [] }]; seen[st] = 1;
    for (var d = 0; d < depth; d++) {
      var nx = [];
      for (var i = 0; i < fr.length; i++) {
        var node = fr[i], last = node.path[node.path.length - 1];
        for (var k = 0; k < S.moves.length; k++) {
          var m = S.moves[k];
          if (last && m.id === 'u' && last.id === 'u') continue;
          if (last && m.id === 'mv' && last.id === 'mv' && last.mv[0] === m.mv[0]) continue;
          var t = C.applyP(node.s, m.p); if (seen[t]) continue; seen[t] = 1;
          var p = node.path.concat([m]);
          if (goal(t)) return p;
          nx.push({ s: t, path: p });
        }
      }
      fr = nx; if (!fr.length) break;
    }
    return null;
  }
  /* 사람이 읽는 풀이: [{kind:'u'|'alg'|'mv', alg, name, times, front}] — 같은 공식 되풀이는 묶음 */
  var FRONT = ['F', 'R', 'B', 'L'];
  function explain(path, st) {
    var out = [];
    path.forEach(function (m) {
      var last = out[out.length - 1];
      if (m.id === 'u' || m.id === 'mv') { out.push({ kind: m.id, alg: m.alg, name: m.alg }); return; }
      var front = C.cen(st, FRONT[m.y]);
      if (last && last.kind === 'alg' && last.id === m.id && last.y === m.y) { last.times++; return; }
      out.push({ kind: 'alg', id: m.id, y: m.y, alg: ALG[m.id], name: NAME[m.id], times: 1, front: front, frontFace: FRONT[m.y] });
    });
    return out;
  }
  /* 화면에서 실제로 돌려 볼 기호(y로 잡아 돌리고 다시 원래대로) */
  function movesOf(path) { var a = []; path.forEach(function (m) { a = a.concat(C.parse(m.alg)); }); return a; }
  function next(st) {
    var si = stageOf(st); if (si >= STAGES.length) return { done: true };
    var p = search(st, si);
    return { stage: si, id: STAGES[si].id, name: STAGES[si].name, path: p, steps: p ? explain(p, st) : null };
  }
  /* 끝까지(시험·점검용) */
  function solveAll(st, max) {
    var all = [], n = 0;
    while (n++ < (max || 60)) { var r = next(st); if (r.done) return { ok: true, moves: all }; if (!r.path) return { ok: false, stage: r.name, moves: all, st: st }; var mv = movesOf(r.path); all = all.concat(mv); st = C.apply(st, mv); }
    return { ok: false, moves: all };
  }
  G.CSOLVE = { ALG: ALG, NAME: NAME, STAGES: STAGES, stageOf: stageOf, search: search, next: next, explain: explain, movesOf: movesOf, solveAll: solveAll, FRONT: FRONT };
})(typeof window !== 'undefined' ? window : globalThis);
