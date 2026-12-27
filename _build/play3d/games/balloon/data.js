/* 열기구 바람 여행: 섬은 9×9칸(x 0~8 동쪽으로, z 0~8 남쪽으로), 곳 아홉은 세 칸씩 떨어져 있음. 방향 0북 1북동 2동 3남동 4남 5남서 6서 7북서 */
var ISLE = [{ n: '산장', x: 1, z: 1, a: 'bear' }, { n: '과수원', x: 4, z: 1, a: 'squirrel' }, { n: '등대', x: 7, z: 1, a: 'rabbit' }, { n: '시장', x: 1, z: 4, a: 'pig' }, { n: '학교', x: 4, z: 4, a: 'owl' }, { n: '항구', x: 7, z: 4, a: 'fox' }, { n: '농장', x: 1, z: 7, a: 'dog' }, { n: '나루터', x: 4, z: 7, a: 'rabbit' }, { n: '기차역', x: 7, z: 7, a: 'squirrel' }];
var WD = ['북쪽', '북동쪽', '동쪽', '남동쪽', '남쪽', '남서쪽', '서쪽', '북서쪽'], WX = [0, 1, 1, 1, 0, -1, -1, -1], WZ = [-1, -1, 0, 1, 1, 1, 0, -1];
var PACK = [{ n: '동서남북', k: '#B5382C', w: [0, 2, 4, 6] }, { n: '지도 말로 찾기', k: '#1F7488', w: [0, 2, 4, 6] }, { n: '여덟 방위', k: '#4C5FA8', w: [0, 1, 2, 3, 4, 5, 6, 7] }, { n: '거리 재기', k: '#2F7A4B', w: [0, 2, 4, 6] }];
/* 편지 한 통: 묶음 k, 지금 있는 칸 → {t 글, x, z, p 곳(있으면)} */
function LETTER(k, at, i, R) {
  function at9(x, z) { return ISLE.filter(function (p) { return p.x === x && p.z === z })[0] } var c, q, d, n = 0;
  while (n++ < 900) {
    c = ISLE[R() * 9 | 0]; if (k === 0) { if (c.x === at.x && c.z === at.z) continue; return { t: c.n + '에 전해 주세요', x: c.x, z: c.z, p: c } }
    if (k < 3) { d = k === 1 ? (R() * 4 | 0) * 2 : i < 1 ? 2 : (R() * 4 | 0) * 2 + 1; q = at9(c.x + WX[d] * 3, c.z + WZ[d] * 3); if (!q || q.x === at.x && q.z === at.z) continue; return { t: c.n + '에서 ' + WD[d] + '으로 갈 때 맨 먼저 나오는 곳에 전해 주세요', x: q.x, z: q.z, p: q, c: c, d: d } }
    d = (R() * 4 | 0) * 2; var a = 1 + (R() * 2 | 0), e = (d + (R() < .5 ? 2 : 6)) % 8, b = i < 2 ? 0 : 1 + (R() * 2 | 0), x = c.x + WX[d] * a + WX[e] * b, z = c.z + WZ[d] * a + WZ[e] * b; if (x < 0 || z < 0 || x > 8 || z > 8 || x === at.x && z === at.z || at9(x, z)) continue;
    return { t: c.n + '에서 ' + WD[d] + '으로 ' + a * 2 + ' km' + (b ? ', 다시 ' + WD[e] + '으로 ' + b * 2 + ' km' : '') + ' 간 곳에 떨어뜨려 주세요', x: x, z: z, p: null, c: c, d: d }
  }
}
/* '여덟 방위' 묶음은 바람이 셋뿐: 없는 쪽은 두 바람을 이어 감(어디서든 어디로나 갈 수 있음 — 넷을 돌려 가며 씀) */
function winds3(R) { var r = (R() * 4 | 0) * 2; return [1, 4, 6].map(function (d) { return (d + r) % 8 }) }
function dirOf(a, b) { return (Math.round(Math.atan2(b.x - a.x, a.z - b.z) / (Math.PI / 4)) + 8) % 8 }
