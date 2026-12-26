/* 등고선 산 만들기 — 땅은 가로세로 -5~5, 높이 단위 1 = 10 m. b: 봉우리 [x, y, 높이, 가로 퍼짐, 세로 퍼짐, 기울기, 날카로움] 여럿 가운데 높은 쪽, 뺄 것은 h */
var LND = [
  { n: '둥근 뒷산', t: '봉우리가 하나예요', b: [[0, 0, 3.6, 3.4, 3.2, 0]] },
  { n: '한쪽이 가파른 산', t: '등고선 사이가 좁은 쪽이 가팔라요', b: [[-1.5, .3, 3.7, 1.9, 2.6, 0], [-1.5, .3, 3.7, 5.2, 2.6, 0, 1]] },
  { n: '낙타 등 봉우리', t: '봉우리가 둘이에요', b: [[-2.1, .4, 3.6, 2.3, 2.6, 0], [2.3, -.4, 2.7, 2.4, 2.5, 0], [0, 0, 1.5, 4.4, 2.8, 0]] },
  { n: '긴 산등성이', t: '능선이 길게 이어져요', b: [[0, 0, 3.6, 4.6, 1.9, .5]] },
  { n: '구멍 난 화산', t: '꼭대기가 움푹 파였어요', b: [[0, 0, 4.7, 3.9, 3.9, 0]], h: [[0, 0, 3.6, 1.7]] },
  { n: '세 봉우리 섬산', t: '높이가 서로 달라요', b: [[-2.3, 1.7, 4.6, 2.2, 2.2, 0], [2.4, 1.3, 2.7, 2, 2.2, 0], [.4, -2.4, 3.6, 2.7, 1.9, 0], [0, 0, 1.4, 4.3, 4, 0]] }
];
var NG = 61;
function hill(o, x, y) { var m = 0, i, q; for (i = 0; i < o.b.length; i++) { q = o.b[i]; var c = Math.cos(q[5] || 0), s = Math.sin(q[5] || 0), u = x - q[0], v = y - q[1], a = (u * c + v * s) / q[3], b = (v * c - u * s) / q[4]; if (q[6] === 1 && u < 0) continue; var d = Math.sqrt(a * a + b * b); m = Math.max(m, q[2] * (d >= 1.3 ? 0 : Math.pow(Math.cos(Math.min(1, d / 1.3) * Math.PI / 2), 1.25))) } (o.h || []).forEach(function (q) { var d = Math.hypot(x - q[0], y - q[1]) / q[3]; if (d < 1) m -= q[2] * Math.pow(Math.cos(d * Math.PI / 2), 1.3) }); var e = Math.max(Math.abs(x), Math.abs(y)); return Math.max(0, m * Math.min(1, (5 - e) / .5)) }
function field(o) { var a = new Float32Array(NG * NG), i, j; for (j = 0; j < NG; j++) for (i = 0; i < NG; i++) a[j * NG + i] = hill(o, i / 6 - 5, j / 6 - 5); return a }
/* 높이 v인 곳을 이은 짧은 선들(칸마다): [[x1,y1,x2,y2]…] 좌표는 칸 번호 */
function lines(a, v) { var o = [], i, j; for (j = 0; j < NG - 1; j++) for (i = 0; i < NG - 1; i++) { var k = j * NG + i, c = [a[k] - v, a[k + 1] - v, a[k + NG + 1] - v, a[k + NG] - v], p = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], q = [], n; for (n = 0; n < 4; n++) { var u = c[n], w = c[(n + 1) % 4]; if (u >= 0 !== w >= 0) { var t = u / (u - w), A = p[n], B = p[(n + 1) % 4]; q.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]) } } for (n = 0; n + 1 < q.length; n += 2) o.push([q[n][0], q[n][1], q[n + 1][0], q[n + 1][1]]) } return o }
/* 물 높이 v 위로 남은 땅이 몇 덩어리인지 */
function isles(a, v) { var s = new Uint8Array(NG * NG), n = 0, i, q, k; for (i = 0; i < a.length; i++) { if (s[i] || a[i] <= v) continue; var c = 0; q = [i]; s[i] = 1; while (q.length) { k = q.pop(); c++; [k % NG ? k - 1 : -1, k % NG < NG - 1 ? k + 1 : -1, k - NG, k + NG].forEach(function (m) { if (m >= 0 && m < a.length && !s[m] && a[m] > v) { s[m] = 1; q.push(m) } }) } if (c > 3) n++ } return n }
