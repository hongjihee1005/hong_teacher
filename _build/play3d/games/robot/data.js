/* 로봇 배달부: 마을(#집 T나무 .길 a·b·c 상자 A·B·C 지붕 색이 같은 집 앞 S로봇), 보는 쪽 d(0동 1남 2서 3북), 풀이 s(F앞 L왼 R오 U싣기 D내리기 I막히면 돌기, 4(…)되풀이) */
var TOWN = [
  { n: '첫 배달', m: ['S.a.A'], d: 0, s: 'FFUFFD', p: 'FLRUD', h: '상자 앞까지 가서 싣고, 집 앞에 내려요' },
  { n: '모퉁이 집', m: ['Sa.', 'T#.', '##A'], d: 0, s: 'FUFRFFD', p: 'FLRUD', h: '로봇이 보는 쪽에서 오른쪽을 생각해요' },
  { n: '빙 돌아서', m: ['..A', '.#T', '.aS'], d: 2, s: 'FUFRFFRFFD', p: 'FLRUD', h: '로봇이 왼쪽을 보고 서 있어요' },
  { n: '긴 길', m: ['S...a...A'], d: 0, s: '4(F)U4(F)D', p: 'FLRUDW', h: '똑같은 명령은 되풀이로 묶어요' },
  { n: '계단 길', m: ['S.#T#', '#..#T', 'T#..#', '#T#aA'], d: 0, s: '3(FRFL)UFD', p: 'FLRUDW', h: '되풀이되는 한 계단을 찾아요' },
  { n: '돌아서 배달', m: ['A.S.a'], d: 0, s: 'FFU2(R)4(F)D', p: 'FLRUDW', h: '두 번 돌면 뒤를 보게 돼요' },
  { n: '네 모퉁이', m: ['S...', 'A##.', '.T#.', '...a'], d: 0, s: '2(3(F)R)U3(F)RFFD', p: 'FLRUDW', h: '되풀이 안에 되풀이를 넣을 수 있어요' },
  { n: '이웃 세 집', m: ['SaAbBcC'], d: 0, s: '3(FUFD)', p: 'FLRUDW', h: '한 집에 배달하는 방법을 찾아 되풀이해요' },
  { n: '막히면 돌기', m: ['S...', 'A##.', 'a...'], d: 0, s: '8(IF)UIFD', p: 'FLRUDWI', h: "새 명령 '막히면 돌기'를 써 봐요" },
  { n: '구불구불', m: ['S..T', '##.#', 'a..#', '.##T', '..A#'], d: 0, s: '2(FFR)FFU2(LFF)D', p: 'FLRUDW', h: '앞쪽과 뒤쪽에 다른 규칙이 있어요' },
  { n: '골목 안 집', m: ['#A#B#C#', 'Sa.b.c.', '#######'], d: 0, s: '3(FULFDRRFLF)', p: 'FLRUDW', h: '골목에 들어갔다 나오는 것까지 한 묶음이에요' },
  { n: '달팽이 마을', m: ['S.....', '#####.', '...A#.', '.T###.', 'a.....'], d: 0, s: '14(IF)U5(IF)D', p: 'FLRUDWI', h: '길을 따라 몇 칸인지 세어 봐요' }];
var BOT = (function () {
  var DX = [1, 0, -1, 0], DZ = [0, 1, 0, -1];
  function parse(t) { var i = 0; function b() { var r = []; while (i < t.length && t[i] !== ')') { var m = /^\d+/.exec(t.slice(i)); if (m) { i += m[0].length + 1; var q = { k: 'W', n: +m[0], b: b() }; i++; r.push(q) } else r.push({ k: t[i++] }) } return r } return b() }
  function str(b) { return b.map(function (q) { return q.k === 'W' ? q.n + '(' + str(q.b) + ')' : q.k }).join('') }
  function count(b) { return b.reduce(function (a, q) { return a + 1 + (q.b ? count(q.b) : 0) }, 0) }
  function start(L) { var s = { d: L.d, h: null, b: {}, H: {}, ok: {}, w: L.m[0].length, l: L.m.length, L: L }; L.m.forEach(function (r, z) { r.split('').forEach(function (c, x) { if (c === 'S') { s.x = x; s.z = z } else if (/[a-c]/.test(c)) s.b[x + ',' + z] = c; else if (/[A-C]/.test(c)) s.H[x + ',' + z] = c.toLowerCase() }) }); return s }
  function road(s, x, z) { var r = s.L.m[z], c = r && r[x]; return !!c && c !== '#' && c !== 'T' }
  function flat(b, out) { out = out || []; b.forEach(function (q) { if (q.k === 'W') for (var i = 0; i < q.n; i++) { if (out.length > 600) return; out.push({ q: q, h: 1 }); flat(q.b, out) } else out.push({ q: q }) }); return out }
  /* 한 명령: 결과 'ok' 또는 까닭 */
  function act(s, k) {
    var x = s.x + DX[s.d], z = s.z + DZ[s.d], c = s.x + ',' + s.z; if (k === 'F') { if (!road(s, x, z)) return 'wall'; s.x = x; s.z = z } else if (k === 'L') s.d = (s.d + 3) % 4; else if (k === 'R') s.d = (s.d + 1) % 4; else if (k === 'I') { if (!road(s, x, z)) { s.d = (s.d + 1) % 4; return 'turn' } return 'pass' }
    else if (k === 'U') { if (s.h) return 'full'; if (!s.b[c]) return 'none'; s.h = s.b[c]; delete s.b[c] } else if (k === 'D') { if (!s.h) return 'empty'; if (s.H[c] !== s.h) return s.H[c] ? 'other' : 'nohouse'; s.ok[s.h] = 1; s.h = null } return 'ok'
  }
  function win(s) { var h = Object.keys(s.H); return h.length > 0 && h.every(function (k) { return s.ok[s.H[k]] }) }
  function sim(L, b) { var s = start(L), f = flat(b), i; for (i = 0; i < f.length; i++) { if (f[i].h) continue; var r = act(s, f[i].q.k); if (!/ok|turn|pass/.test(r)) return { s: s, e: r, i: i } } return { s: s, e: win(s) ? 'win' : 'end' } }
  return { parse: parse, str: str, count: count, start: start, road: road, flat: flat, act: act, win: win, sim: sim, DX: DX, DZ: DZ }
})();
