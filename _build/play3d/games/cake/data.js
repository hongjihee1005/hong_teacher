/* 똑같이 케이크 가게 — p: 위에서 본 모양(둥근 것 r, 네모 [가로, 세로]), n: 몇 조각, c: 가장 적게 자르는 횟수, a: 손님 */
var ORD = [
  { n: 2, c: 1, t: '딸기 케이크', a: 'rabbit', r: 2.2, k: 'berry' },
  { n: 3, c: 2, t: '카스텔라', a: 'bear', b: [4.8, 3], k: 'sponge' },
  { n: 4, c: 2, t: '초록 차 케이크', a: 'fox', r: 2.2, k: 'tea' },
  { n: 5, c: 4, t: '긴 롤케이크', a: 'squirrel', b: [6.4, 1.8], k: 'roll' },
  { n: 6, c: 3, t: '블루베리 케이크', a: 'owl', r: 2.3, k: 'blue' },
  { n: 8, c: 4, t: '초콜릿 케이크', a: 'pig', b: [5, 3.4], k: 'choco' }
], WHO = { rabbit: '토끼', bear: '곰', fox: '여우', squirrel: '다람쥐', owl: '부엉이', pig: '돼지' };
/* 층: [두께, 색] 아래부터 */
var LAY = { berry: [[.34, '#F0C987'], [.12, '#FFF4E8'], [.34, '#F0C987'], [.16, '#FFF9F2']], sponge: [[.72, '#F4CE74'], [.1, '#A8622C']], tea: [[.32, '#A9C06A'], [.12, '#FFFBEF'], [.32, '#A9C06A'], [.16, '#7E9C46']], roll: [[.7, '#EFC27C'], [.14, '#FFF6EA']], blue: [[.32, '#E9C48E'], [.12, '#C9B7E8'], [.32, '#E9C48E'], [.16, '#EDE6FA']], choco: [[.34, '#6A3E28'], [.12, '#F3E1C8'], [.34, '#6A3E28'], [.14, '#3F2317']] };
function shapeOf(o) { var a = [], i; if (o.r) { for (i = 0; i < 72; i++) a.push([Math.cos(i / 36 * Math.PI) * o.r, Math.sin(i / 36 * Math.PI) * o.r]); return a } var w = o.b[0] / 2, h = o.b[1] / 2; return [[-w, -h], [w, -h], [w, h], [-w, h]] }
function areaOf(p) { var s = 0, i, q; for (i = 0; i < p.length; i++) { q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1] } return Math.abs(s) / 2 }
function midOf(p) { var x = 0, y = 0, s = 0, i, q, c; for (i = 0; i < p.length; i++) { q = p[(i + 1) % p.length]; c = p[i][0] * q[1] - q[0] * p[i][1]; s += c; x += (p[i][0] + q[0]) * c; y += (p[i][1] + q[1]) * c } return [x / 3 / s, y / 3 / s] }
/* 선(점 x,y 각 a)으로 볼록한 모양 나누기 → [왼쪽, 오른쪽](닿지 않으면 하나는 빈 것) */
function cutBy(p, l) { var nx = -Math.sin(l.a), ny = Math.cos(l.a), A = [], B = [], i; for (i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length], u = (a[0] - l.x) * nx + (a[1] - l.y) * ny, v = (b[0] - l.x) * nx + (b[1] - l.y) * ny; if (Math.abs(u) < 1e-7) { A.push(a); B.push(a); u = 0 } else (u > 0 ? A : B).push(a); if (Math.abs(v) < 1e-7) v = 0; if (u * v < 0) { var t = u / (u - v), q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; A.push(q); B.push(q) } } return [A, B].map(function (q) { return q.length > 2 && areaOf(q) > .004 ? q : null }) }
function inside(p, x, y) { var s = 0, i, a, b, c; for (i = 0; i < p.length; i++) { a = p[i]; b = p[(i + 1) % p.length]; c = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]); if (c && s && c * s < 0) return false; if (c) s = c } return true }
