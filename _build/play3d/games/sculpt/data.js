/* 조각 공원: 바닥 일곱 칸 × 세 줄. 조각 = [가로 0~6, 세로 0~2(뒤→앞), 모양 b 상자·c 기둥·s 공·k 고깔, 색, 크기 1~3] */
var COLR = { r: ['빨강', '#D2432F'], y: ['노랑', '#F0B92A'], b: ['파랑', '#2B63AE'], w: ['하양', '#F7F4EC'], k: ['검정', '#2A2C31'] }, SHP = { b: '상자', c: '기둥', s: '공', k: '고깔' }, SZ = ['작게', '보통', '크게'];
var ART = (function () {
  function key(p) { return p[2] + p[3] + p[4] } function at(L, x, z) { return L.find(function (p) { return p[0] === x && p[1] === z }) }
  function rowOf(L) { var z = L[0][1]; if (L.some(function (p) { return p[1] !== z })) return null; var a = L.slice().sort(function (p, q) { return p[0] - q[0] }); for (var i = 1; i < a.length; i++) if (a[i][0] !== a[0][0] + i) return null; return a }
  function mirror(L) { return L.every(function (p) { var q = at(L, 6 - p[0], p[1]); return q && key(q) === key(p) }) }
  function turn(L) { return L.reduce(function (a, p) { return a + (p[0] - 3) * p[4] }, 0) }
  /* 원리마다 [이름, 짧은 설명, 확인(L) → 맞으면 '' 아니면 무엇이 모자란지, 까닭(보기 활동)] */
  var R = {
    sym: ['대칭', '가운데를 접으면 왼쪽과 오른쪽이 겹쳐요', function (L) { if (L.length < 6) return '조각을 여섯 개보다 많이 놓아요'; if (!L.some(function (p) { return p[0] !== 3 })) return '가운데 말고 양쪽에도 놓아요'; return mirror(L) ? '' : '왼쪽과 오른쪽이 서로 다른 곳이 있어요' }, '왼쪽과 오른쪽이 거울처럼 같아서'],
    rep: ['반복', '같은 무늬가 두 번 넘게 이어져요', function (L) { if (L.length < 6) return '한 줄로 여섯 개보다 많이 놓아요'; var a = rowOf(L), n; if (!a) return '한 줄로 빈칸 없이 이어 놓아요'; for (n = 2; n <= 3; n++) if (a.length >= n * 2 && a.every(function (p, i) { return key(p) === key(a[i % n]) }) && !a.every(function (p) { return key(p) === key(a[0]) })) return ''; return '조각 두세 개로 된 무늬를 똑같이 되풀이해요' }, '같은 묶음이 차례로 되풀이되어서'],
    gra: ['점점 커지기', '크기가 차례로 달라져요', function (L) { if (L.length < 3) return '세 개보다 많이 놓아요'; var a = rowOf(L); if (!a) return '한 줄로 빈칸 없이 이어 놓아요'; var u = 1, d = 1, i, two = a[0][4] !== a[a.length - 1][4]; for (i = 1; i < a.length; i++) { if (a[i][4] < a[i - 1][4]) u = 0; if (a[i][4] > a[i - 1][4]) d = 0 } var S = {}; a.forEach(function (p) { S[p[4]] = 1 }); return (u || d) && two && Object.keys(S).length === 3 ? '' : '작게, 보통, 크게가 차례로 이어지게 놓아요' }, '크기가 한쪽으로 갈수록 커져서'],
    emp: ['강조', '하나만 달라서 눈에 띄어요', function (L) { if (L.length < 6) return '조각을 여섯 개보다 많이 놓아요'; var C = {}; L.forEach(function (p) { (C[key(p)] = C[key(p)] || []).push(p) }); var k = Object.keys(C); if (k.length === 1) return '모두 똑같아요. 하나만 다르게 바꿔요'; if (k.length > 2) return '나머지는 모두 똑같게 맞춰요'; return C[k[0]].length === 1 || C[k[1]].length === 1 ? '' : '다른 조각은 하나만 있어야 눈에 띄어요' }, '여럿 가운데 하나만 다르게 생겨서'],
    con: ['대비', '아주 다른 둘을 나란히 두어요', function (L) { if (L.length < 4) return '네 개보다 많이 놓아요'; var C = {}; L.forEach(function (p) { (C[p[3]] = C[p[3]] || []).push(p[4]) }); var k = Object.keys(C); if (k.length !== 2) return '색을 꼭 두 가지만 써요'; if (C[k[0]].length < 2 || C[k[1]].length < 2) return '두 색을 두 개씩은 써요'; var a = C[k[0]], b = C[k[1]], all = function (l, v) { return l.every(function (x) { return x === v }) }; return all(a, 1) && all(b, 3) || all(a, 3) && all(b, 1) ? '' : '한 색은 모두 크게, 다른 색은 모두 작게 해요' }, '큰 것과 작은 것, 두 색이 뚜렷하게 맞서서'],
    bal: ['균형', '모양은 달라도 양쪽 무게가 비슷해요', function (L) { if (L.length < 4) return '네 개보다 많이 놓아요'; if (mirror(L)) return '이번에는 왼쪽과 오른쪽을 다르게 해요'; var t = turn(L); return t === 0 ? '' : (t > 0 ? '오른쪽' : '왼쪽') + '이 더 무거워 보여요' }, '모양은 다른데 양쪽 무게가 비슷해 보여서']
  };
  return { R: R, K: Object.keys(R), key: key, at: at, mirror: mirror, turn: turn }
})();
/* 어떤 원리일까: 원리마다 보기 조각. 이 가운데 답 하나만 맞는지 walk11.js가 봄 */
var SHOW = {
  sym: [[0, 1, 'b', 'b', 1], [1, 1, 'k', 'y', 2], [2, 1, 'c', 'b', 2], [3, 1, 's', 'r', 3], [4, 1, 'c', 'b', 2], [5, 1, 'k', 'y', 2], [6, 1, 'b', 'b', 1]],
  rep: [[0, 1, 'c', 'r', 2], [1, 1, 's', 'w', 1], [2, 1, 'c', 'r', 2], [3, 1, 's', 'w', 1], [4, 1, 'c', 'r', 2], [5, 1, 's', 'w', 1]],
  gra: [[1, 1, 'k', 'y', 1], [2, 1, 'k', 'y', 1], [3, 1, 'k', 'y', 2], [4, 1, 'k', 'y', 2], [5, 1, 'k', 'y', 3]],
  emp: [[0, 0, 'b', 'w', 2], [2, 0, 'b', 'w', 2], [4, 0, 'b', 'w', 2], [6, 0, 'b', 'w', 2], [1, 2, 'b', 'w', 2], [3, 2, 'b', 'w', 2], [5, 2, 's', 'r', 2]],
  con: [[1, 1, 'b', 'k', 3], [2, 0, 's', 'y', 1], [4, 1, 'b', 'k', 3], [5, 2, 's', 'y', 1], [6, 1, 's', 'y', 1]],
  bal: [[0, 1, 'c', 'b', 1], [1, 2, 's', 'y', 1], [2, 0, 'k', 'r', 1], [5, 1, 'b', 'r', 3]]
};
/* 어긋난 하나: [원리, 조각들, 어긋난 조각 번호, 까닭] */
var ODD = [
  ['sym', [[0, 1, 's', 'b', 1], [1, 1, 'c', 'w', 2], [2, 1, 'b', 'r', 2], [3, 1, 'k', 'y', 3], [4, 1, 'b', 'r', 2], [5, 1, 'c', 'w', 3], [6, 1, 's', 'b', 1]], 5, '맞은편 기둥은 보통 크기인데 이것만 커요', 2],
  ['rep', [[0, 1, 'b', 'b', 2], [1, 1, 'k', 'y', 2], [2, 1, 'b', 'b', 2], [3, 1, 'k', 'y', 2], [4, 1, 'b', 'b', 2], [5, 1, 's', 'y', 2]], 5, '상자 다음에는 늘 고깔이 왔어요', 1],
  ['gra', [[1, 1, 'c', 'r', 1], [2, 1, 'c', 'r', 3], [3, 1, 'c', 'r', 2], [4, 1, 'c', 'r', 2], [5, 1, 'c', 'r', 3]], 1, '작은 것 다음에 갑자기 커졌어요', 1],
  ['emp', [[0, 0, 's', 'w', 1], [2, 0, 's', 'w', 1], [4, 0, 's', 'w', 1], [6, 0, 'c', 'k', 1], [1, 2, 's', 'w', 1], [3, 2, 's', 'r', 3], [5, 2, 's', 'w', 1]], 3, '크고 빨간 공만 눈에 띄어야 하는데 검은 기둥도 달라요', 0],
  ['rep', [[0, 1, 'b', 'r', 2], [1, 1, 's', 'w', 1], [2, 1, 'b', 'r', 2], [3, 1, 's', 'b', 1], [4, 1, 'b', 'r', 2], [5, 1, 's', 'w', 1]], 3, '상자 사이의 공은 모두 하얀색이었어요', 1],
  ['sym', [[1, 0, 'k', 'b', 2], [5, 0, 'k', 'b', 2], [0, 1, 'b', 'k', 1], [6, 1, 'b', 'y', 1], [2, 2, 's', 'w', 2], [4, 2, 's', 'w', 2], [3, 1, 'c', 'k', 3]], 3, '맞은편 상자와 모양과 크기는 같은데 색이 달라요', 2]
];
var FEEL = ['고요한', '신나는', '힘찬', '따뜻한', '쓸쓸한', '장난스러운', '단단한', '자라나는'];
