/* 사람 손님 14명(2026-12-25 선생님 요청 '동물이 아니라 사람으로, 아니면 선택하도록').
   goods.js의 person(i)과 같은 틀(userData: body·legs·arms·head·bag·nm)이라 다른 3D 게임에서도 person 자리에 그대로 쓸 수 있음.
   짝수 번호 = 높은 목소리(tori: 아이·여자 어른), 홀수 번호 = 낮은 목소리(momo: 남자 어른) */
import * as THREE from 'three';
import { mat, mesh, rbox, cyl, canTex } from '../escape3d/core3d.js';
import { G, at, rot, lathe, star } from '../escape3d/kit.js';
import { pack } from '../escape3d/aqua_parts.js';
const PI = Math.PI, dk = (c, k = .74) => new THREE.Color(c).multiplyScalar(k).getHex(), two = f => [-1, 1].flatMap(f);
const el = (r, c, x, y, z, a = 1, b = 1, d = 1, h = .8) => { const m = mesh(new THREE.SphereGeometry(r, 26, 20), mat(c, h), x, y, z); m.scale.set(a, b, d); return m };
const tor = (R, r, c, x, y, z, arc = PI * 2, h = .7) => mesh(new THREE.TorusGeometry(R, r, 10, 30, arc), mat(c, h), x, y, z);
const S1 = 0xf7cfae, S2 = 0xefbd96, S3 = 0xd9a077, S4 = 0xa8714c, BK = 0x2a2220, BR = 0x4a3024, GR = 0xc9c9ce, WH = 0xeeeef0;
/* o 체형(BUILD) · m 입(open 활짝·soft 다문 웃음) · fr 주근깨
   k 키(아이 .9 안팎, 어른 1.1) · s 살빛 · h 머리 색 · st 머리 모양 · c 옷 색 · w 옷(dress·tee·over·shirt·hood·vest) · b 바지 색 · x 덧붙임 */
export const FOLK = [
  { nm: '아이', k: .92, o: 'kid', m: 'open', s: S1, h: BK, st: 'twin', c: 0xf27a9a, w: 'dress', p: 'dots', x: ['bow'] },
  { nm: '아저씨', k: 1.1, o: 'man', m: 'soft', s: S2, h: BK, st: 'short', c: 0x3b8fe0, p: 'check', w: 'shirt', b: 0x3a4a6a, x: ['glass'] },
  { nm: '아주머니', k: 1.06, o: 'lady', m: 'open', s: S1, h: BR, st: 'bob', c: 0xf2c230, p: 'knit', w: 'shirt', b: 0x6a5a8a },
  { nm: '오빠', k: 1.02, o: 'boy', m: 'open', s: S2, h: BR, st: 'spiky', c: 0x3da35d, w: 'hood', b: 0x3a4a6a },
  { nm: '할머니', k: .98, o: 'old', m: 'soft', s: S1, h: GR, st: 'perm', c: 0xc25a6a, p: 'knit', w: 'vest', b: 0x5a4a5a, x: ['glass'] },
  { nm: '할아버지', k: 1.02, o: 'old', m: 'soft', s: S2, h: WH, st: 'bald', c: 0x4f8f8f, p: 'knit', w: 'vest', b: 0x5a4a3a, x: ['stache'] },
  { nm: '아이', k: .88, o: 'kid', m: 'open', s: S3, h: BK, st: 'bun', c: 0x8a5bc9, w: 'over', b: 0x8a5bc9 },
  { nm: '요리사 아저씨', k: 1.1, o: 'big', m: 'open', s: S1, h: BK, st: 'short', c: 0xf4f4f6, w: 'shirt', b: 0x3a3a46, x: ['chef'] },
  { nm: '아이', k: .9, o: 'kid', m: 'open', fr: 1, s: S1, h: BR, st: 'bob', c: 0x5ab46a, w: 'over', b: 0x4a78b8, x: ['band'] },
  { nm: '운동하는 아저씨', k: 1.12, o: 'fit', m: 'open', s: S4, h: BK, st: 'curl', c: 0xe5534b, w: 'tee', b: 0x2c3448 },
  { nm: '선생님', k: 1.07, o: 'lady', m: 'soft', s: S2, h: BK, st: 'pony', c: 0x4a78b8, w: 'shirt', b: 0x2c3448, x: ['glass'] },
  { nm: '집배원 아저씨', k: 1.09, o: 'man', m: 'open', s: S2, h: BK, st: 'under', c: 0xe8663d, w: 'shirt', b: 0x3a4a6a, x: ['cap'] },
  { nm: '언니', k: 1.02, o: 'lady', m: 'open', s: S4, h: BK, st: 'puff', c: 0xf2b52a, w: 'dress', p: 'dots', x: ['band'] },
  { nm: '삼촌', k: 1.1, o: 'man', m: 'soft', s: S1, h: BR, st: 'part', c: 0x5a9ad8, w: 'hood', b: 0x7a6248 }
];
/* 결이 있는 재질: 머리카락(세로 결)·옷감(줄무늬·물방울·뜨개·체크). 같은 것은 한 번만 만듦 */
const TX = {}, css = c => '#' + new THREE.Color(c).getHexString(), tex = (k, w, h, fn, u = 1, v = 1, ro = .85) => TX[k] || (TX[k] = (() => { const t = canTex(w, h, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(u, v); return new THREE.MeshStandardMaterial({ map: t, roughness: ro }) })());
const hairM = c => tex('h' + c, 512, 64, (x, w, h) => { x.fillStyle = css(c); x.fillRect(0, 0, w, h); for (let i = 0; i < 190; i++) { const a = Math.sin(i * 91.7) * 43758.5, r = a - Math.floor(a), l = i % 3 === 0; x.fillStyle = l ? `rgba(255,235,215,${(.05 + r * .11).toFixed(3)})` : `rgba(0,0,0,${(.06 + r * .16).toFixed(3)})`; x.fillRect((r * 977 + i * 2.7) % w, 0, 1 + r * 2.6, h) } }, 1, 1, .58);
const CLOTH = {
  dots: c => tex('d' + c, 256, 256, (x, w) => { x.fillStyle = css(c); x.fillRect(0, 0, w, w); x.fillStyle = 'rgba(255,255,255,.82)'; [[64, 64], [192, 192]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 19, 13, 0, 0, 7); x.fill() }) }, 11, 5),
  stripe: c => tex('s' + c, 32, 256, (x, w, h) => { x.fillStyle = css(c); x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.85)'; x.fillRect(0, 150, w, 46) }, 1, 7),
  knit: c => tex('k' + c, 64, 64, (x, w) => { x.fillStyle = css(c); x.fillRect(0, 0, w, w); x.lineWidth = 7; [['rgba(0,0,0,.17)', 0], ['rgba(255,255,255,.17)', 5]].forEach(([k, d]) => { x.strokeStyle = k; x.beginPath(); x.moveTo(6 + d, 4); x.lineTo(32, 40 + d); x.lineTo(58 - d, 4); x.stroke() }) }, 26, 18, .95),
  check: c => tex('c' + c, 128, 128, (x, w) => { x.fillStyle = css(c); x.fillRect(0, 0, w, w); x.fillStyle = 'rgba(255,255,255,.2)'; x.fillRect(0, 0, 44, w); x.fillRect(0, 0, w, 44); x.fillStyle = 'rgba(20,20,60,.16)'; x.fillRect(84, 0, 12, w); x.fillRect(0, 84, w, 12) }, 9, 6)
};
/* ── 빚기 도구 ── */
const V = (x, y, z) => new THREE.Vector3(x, y, z), gs = (d, w) => Math.exp(-(d * d) / (2 * w * w)), sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) };
/* 격자 곡면: fn(u, v) → [x, y, z, 무늬u, 무늬v]. loop면 u=0과 1의 법선을 이어 이음매가 안 보임 */
function grid(nu, nv, fn, loop) {
  const P = [], T = [], I = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = fn(i / nu, j / nv); P.push(q[0], q[1], q[2]); T.push(q[3] ?? i / nu, q[4] ?? j / nv) }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; I.push(a, b, d, a, d, c) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals();
  if (loop) { const q = g.attributes.position, n = g.attributes.normal, c = [0, 1, 2].map(k => P.reduce((s, x, i) => i % 3 === k ? s + x : s, 0) / q.count); let o = 0; for (let i = 0; i < q.count; i++) o += (q.getX(i) - c[0]) * n.getX(i) + (q.getY(i) - c[1]) * n.getY(i) + (q.getZ(i) - c[2]) * n.getZ(i); if (o < 0) { I.reverse(); g.setIndex(I); g.computeVertexNormals() } } /* 닫힌 면은 늘 바깥을 보게 */
  if (loop) { const n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z) } } return g;
}
/* 굵기가 변하는 관: P 지나는 점, R(k) 굵기. 머리 가닥·눈썹·입술·소매·손가락에 모두 씀 */
function strand(P, R, M, n = 14, m = 9, uv = [1, 1], swap = false) {
  const C = new THREE.CatmullRomCurve3(P), g = new THREE.TubeGeometry(C, n, 1, m), q = g.attributes.position, u = g.attributes.uv, N = g.attributes.normal, v = V(0, 0, 0);
  for (let i = 0; i < q.count; i++) { const k = Math.floor(i / (m + 1)) / n, o = C.getPointAt(Math.min(1, k)), w = (i % (m + 1)) / m; v.fromBufferAttribute(q, i).sub(o).multiplyScalar(typeof R === 'number' ? R : R(k, w)).add(o); q.setXYZ(i, v.x, v.y, v.z); u.setXY(i, swap ? u.getY(i) * uv[0] : w * uv[0], swap ? u.getX(i) * uv[1] : k * uv[1]) }
  g.computeVertexNormals(); for (let j = 0; j <= n; j++) { const a = j * (m + 1), b = a + m; v.set(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z) } return mesh(g, M);
}
const tip = (r, e = .1) => k => r * Math.max(e, Math.pow(Math.sin(PI * (.06 + k * .9)), .7));
/* 얼굴 모양: 공을 볼·턱·눈자리·콧대·코끝·콧방울·입 둘레로 빚음. a = 옆 각도(앞이 0), t = 정수리에서 내려온 각도 */
const FACE = { kid: [.032, .012, .045, .75], boy: [.018, .022, .055, .9], man: [.012, .032, .065, 1.1], big: [.04, .026, .066, 1.12], fit: [.008, .036, .066, 1.12], lady: [.014, .018, .05, .8], old: [.026, .026, .062, 1.08] };
function skull(o, a, t) {
  const [ck, ch, ns, br] = FACE[o], x = Math.sin(a) * Math.sin(t), y = Math.cos(t), z = Math.cos(a) * Math.sin(t), f = z > 0 ? 1 : 0, ax = Math.abs(x); let r = .5;
  r += f * ck * gs(ax - .5, .22) * gs(y + .36, .2);                          /* 볼 */
  r += f * ch * gs(x, .2) * gs(y + .84, .17);                               /* 턱 끝 */
  r -= f * .02 * gs(ax - .37, .13) * gs(y - .03, .12);                       /* 눈자리 */
  r += f * .01 * br * gs(ax - .3, .2) * gs(y - .3, .08);                     /* 눈두덩 */
  r += f * (ns * .4 * gs(x, .05) * sst(-.2, -.02, y) * (1 - sst(-.02, .22, y)) + ns * gs(x, .068) * gs(y + .15, .062) + ns * .42 * gs(ax - .088, .042) * gs(y + .175, .042)); /* 콧대·코끝·콧방울 */
  r += f * .012 * gs(x, .2) * gs(y + .44, .13);                              /* 입 둘레 */
  r -= f * .008 * gs(x, .12) * gs(y + .63, .05);                             /* 입술 아래 오목한 곳 */
  const w = 1 - (y < -.35 ? sst(-.35, -1, y) * (o === 'kid' ? .06 : o === 'lady' ? .12 : .05) : 0);
  return [x * r * w, y * r * (y < 0 ? 1.03 : 1), z * r * (z > 0 ? .95 : .97)];
}
/* 얼굴 겉면 위의 점: 앞에서 본 (x, y)에서 l만큼 띄움 */
function onF(o, x, y, l = 0) { let dx = x * 2, dy = y * 2, q; for (let i = 0; i < 6; i++) { const t = Math.acos(Math.max(-.99, Math.min(.99, dy))), a = Math.asin(Math.max(-.99, Math.min(.99, dx / Math.sin(t)))); q = skull(o, a, t); dx += (x - q[0]) * 1.8; dy += (y - q[1]) * 1.8 } return V(x, y, q[2] + l) }
/* 살결: 볼·코·귀 둘레의 발그레함, 주근깨, 나이 든 얼굴의 잔주름 */
const skinM = f => tex('skin' + f.nm + f.s + f.o + (f.fr || 0) + f.st, 1024, 512, (x, W, H) => {
  const P = (a, y) => [W * (.25 + a / (2 * PI)), H * Math.acos(y) / PI], spot = (a, y, r, c, k = 1) => { const [u, v] = P(a, y), g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, c + ')'); g.addColorStop(.45, c.replace(/[\d.]+$/, m => m * .62) + ')'); g.addColorStop(1, c.replace(/[\d.]+$/, '0)').replace('))', ')')); x.save(); x.translate(u, v); x.scale(1, k); x.fillStyle = g; x.fillRect(-r, -r, 2 * r, 2 * r); x.restore() };
  x.fillStyle = css(f.s); x.fillRect(0, 0, W, H); const dkS = f.s === S4, rosy = dkS ? 'rgba(190,60,40,' : 'rgba(240,92,84,', sh = dkS ? 'rgba(70,30,15,' : 'rgba(176,96,62,';
  [-1, 1].forEach(s => { spot(s * .68, -.3, f.o === 'kid' ? 62 : 54, rosy + (f.o === 'kid' ? .4 : f.o === 'man' || f.o === 'fit' ? .2 : .29), .82); spot(s * .38, .05, 44, sh + .2, .8); spot(s * .17, -.02, 20, sh + .16, 1.5) });
  spot(0, -.15, 17, rosy + .3); spot(0, -.62, 34, sh + .16, .4); spot(0, -.98, 260, sh + .4, .35); spot(0, -.27, 12, sh + .2, 1.2);
  if (f.fr) for (let i = 0; i < 18; i++) { const h = Math.sin(i * 77.7) * 999, r = h - Math.floor(h), s = i % 2 ? 1 : -1, [u, v] = P(s * (.3 + r * .42), -.13 - ((i * 7) % 10) * .018); x.fillStyle = 'rgba(160,88,50,.42)'; x.beginPath(); x.arc(u, v, 1.7 + r * 1.3, 0, 7); x.fill() }
  if (f.o === 'old') { x.strokeStyle = 'rgba(140,80,55,.42)'; x.lineCap = 'round'; const ln = (w, ...q) => { x.lineWidth = w; x.beginPath(); q.map(([a, y]) => P(a, y)).forEach(([u, v], i, L) => i === 1 ? x.quadraticCurveTo(u, v, ...L[2]) : i ? 0 : x.moveTo(u, v)); x.stroke() }; [.44, .53, .61].forEach((y, i) => ln(2.4, [-.38 + i * .05, y], [0, y + .05], [.38 - i * .05, y])); [-1, 1].forEach(s => { ln(2.8, [s * .24, -.2], [s * .48, -.3], [s * .46, -.5]); [-1, 0, 1].forEach(k => ln(2, [s * .66, .02 + k * .03], [s * .74, .03 + k * .06], [s * .82, .02 + k * .1])); ln(2, [s * .24, -.12], [s * .4, -.19], [s * .54, -.12]) }) }
  if (f.o === 'man' || f.o === 'big') { spot(-.3, -.72, 60, 'rgba(70,70,80,.13', .5); spot(.3, -.72, 60, 'rgba(70,70,80,.13', .5) }
}, 1, 1, .62);
/* 눈알: 흰자 위 그늘·홍채 결·동공·빛 반사를 한 장에 */
const eyeM = c => tex('eye' + c, 256, 256, (x, w) => {
  const C = new THREE.Color(c), h = k => '#' + C.clone().multiplyScalar(k).getHexString(); x.fillStyle = '#fdfbf8'; x.fillRect(0, 0, w, w); x.save(); x.translate(128, 134); x.scale(1, 1.08); let g = x.createRadialGradient(0, 0, 8, 0, 0, 82); g.addColorStop(0, h(.45)); g.addColorStop(.5, h(1)); g.addColorStop(.84, h(1.7)); g.addColorStop(.93, h(.5)); g.addColorStop(1, h(.3)); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 82, 0, 7); x.fill();
  for (let i = 0; i < 64; i++) { const a = i * .0982, r = Math.sin(i * 33.3) * 12; x.strokeStyle = i % 2 ? 'rgba(255,205,150,.24)' : 'rgba(20,8,0,.24)'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(Math.cos(a) * 38, Math.sin(a) * 38); x.lineTo(Math.cos(a) * (64 + r), Math.sin(a) * (64 + r)); x.stroke() }
  g = x.createRadialGradient(0, 46, 4, 0, 46, 48); g.addColorStop(0, 'rgba(255,190,120,.5)'); g.addColorStop(1, 'rgba(255,190,120,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 76, 0, 7); x.fill(); x.fillStyle = '#0d0908'; x.beginPath(); x.arc(0, 0, 41, 0, 7); x.fill(); x.restore();
  g = x.createLinearGradient(0, 20, 0, 120); g.addColorStop(0, 'rgba(50,30,30,.62)'); g.addColorStop(1, 'rgba(50,30,30,0)'); x.fillStyle = g; x.fillRect(0, 0, w, 120);
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(158, 98, 21, 25, .3, 0, 7); x.fill(); x.globalAlpha = .85; x.beginPath(); x.arc(98, 168, 11, 0, 7); x.fill(); x.globalAlpha = .5; x.beginPath(); x.arc(152, 176, 6, 0, 7); x.fill() }, 1, 1, .18);
/* 머리통 반지름 .5, 앞은 +z */
function hair(st, c) {
  const M = hairM(c), D = hairM(dk(c, .86)), cap = (a, th, k = 1.07) => { const R = .5 * k, m = mesh(grid(110, 26, (u, v) => { const p = u * PI * 2, t = v * PI * th + .001, g = R + sst(.04, .3, v) * (.0075 * Math.sin(p * 26 + Math.sin(p * 5) * 1.6) + .006 * Math.sin(p * 11 + 1)) - .03 * sst(.9, 1, v); return [-Math.cos(p) * Math.sin(t) * g, Math.cos(t) * g, Math.sin(p) * Math.sin(t) * g, u, 1 - v] }, true), M, 0, .02, -.02); m.rotation.x = -a; m.scale.set(1.01, 1.02, .98); return m };
  const e = (r, x, y, z, a, b, d, rz = 0) => { const q = mesh(new THREE.SphereGeometry(r, 26, 18), M, x, y, z); q.scale.set(a, b, d); q.rotation.z = rz; return q };
  /* 가닥: 머리 겉면을 따라 내려오며 끝이 뾰족해짐. a0→a1 옆 각도, t0→t1 정수리에서 내려온 각도 */
  const lock = (a0, a1, t0, t1, r, R = .53, m = M) => { const P = [], n = 9; for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + (a1 - a0) * k, t = t0 + (t1 - t0) * k; P.push(new THREE.Vector3(Math.sin(a) * Math.sin(t) * R, Math.cos(t) * R + .02, Math.cos(a) * Math.sin(t) * R * .97 - .01)) } return strand(P, k => r * (k < .25 ? .45 + k * 2.2 : Math.pow(1 - (k - .25) / .75, .62) * .98 + .02), m, 16, 9, [.3, 1], true) };
  const base = () => cap(.76, .6), bang = () => [-.98, -.78, -.6, -.42, -.24, -.06, .12, .3, .48, .66, .86].map((a, i) => lock(a * .5 + .1, a + (i % 3 - 1) * .05, .3, 1.13 + [0, .1, .04][i % 3] + Math.abs(a) * .13, .074, .522, i % 2 ? D : M)), side = () => two(s => [lock(s * 1.05, s * 1.3, .75, 1.66, .07, .5), lock(s * 1.3, s * 1.46, .75, 1.6, .06, .505, D)]);
  const sweep = () => [[.55, -1.02, 1.34], [.53, -.84, 1.24], [.51, -.64, 1.15], [.49, -.44, 1.09], [.47, -.23, 1.04], [.46, -.02, 1.0], [.48, .2, .98], [.52, .42, 1.0], [.58, .64, 1.05], [.64, .86, 1.13], [.72, 1.08, 1.26]].map(([a, b, t], i) => lock(a, b, .4, t, .086, .525, i % 2 ? D : M));
  const tail = (x, y, z, h, s = 0) => [[0, .03], [.06, .03], [-.06, .03], [.04, -.05], [-.04, -.05], [0, -.07], [.02, .07]].map(([dx, dz], i) => strand([V(x + dx * .4, y + .03, z + dz * .4), V(x + dx * 1.3 + s * .3 * h, y - h * .32, z + dz * 1.3), V(x + dx * 1.2 + s * .8 * h, y - h * .75, z + dz), V(x + dx * .5 + s * .75 * h, y - h * 1.12 - (i % 3) * .03, z + dz * .5)], k => .068 * (k < .3 ? .6 + k * 1.33 : Math.pow(1 - (k - .3) / .7, .5) * .97 + .03), i % 2 ? D : M, 16, 9, [.3, 1], true));
  const cu = (r, x, y, z, n) => { const w = Math.round(x * 90) & 1 ? 1 : -1, h = x * 40 + y * 23, q = strand([...Array(12)].map((_, i) => { const k = i / 11, a = h + w * k * 9.4, R = r * (.08 + .66 * k); return V(Math.cos(a) * R, Math.sin(a) * R, r * (.62 * (1 - k * k) - .1)) }), k => r * (.4 - .06 * k) * Math.min(1, .55 + k * 3, (1 - k) * 7 + .15), w > 0 ? D : M, 30, 7, [.2, 1.4], true); q.position.set(x, y, z); q.quaternion.setFromUnitVectors(V(0, 0, 1), n.normalize()); return q };
  return {
    short: () => [base(), ...bang(), ...side()],
    under: () => [base(), ...two(s => [lock(s * 1.15, s * 1.33, 1.3, 1.78, .055, .49), lock(s * 1.0, s * 1.22, 1.3, 1.62, .05, .49, D)])], /* 모자 밑 */
    part: () => [base(), ...sweep(), ...side()],
    spiky: () => [base(), ...side(), ...bang(), ...[-2, -1, 0, 1, 2].flatMap(i => [.2, -.08].map((z, j) => { const X = i * .15, Y = .47 - Math.abs(i) * .055; return strand([V(X, Y, z), V(X * 1.2, Y + .12, z + .02), V(X * 1.45 + .02, Y + .2, z + (j ? .03 : .1))], k => .1 * Math.pow(1 - k, .75) + .003, j ? D : M, 10, 9, [.3, 1], true) }))],
    bob: () => [cap(.74, .64, 1.09), ...bang(), ...[...Array(27)].map((_, i) => { const a = 1.02 + i / 26 * (PI * 2 - 2.04), R = .515, sx = Math.sin(a), cz = Math.cos(a), b = -.44 - (i % 3) * .016; return strand([V(sx * .43, .33, cz * .42 - .03), V(sx * .5, .16, cz * .49 - .03), V(sx * (R + .025), -.05, cz * (R + .02) - .03), V(sx * (R + .03), -.28, cz * (R + .01) - .02), V(sx * (R - .07), b, cz * (R - .07) - .01)], k => .072 * (k < .3 ? .2 + k * 2.67 : k > .8 ? 1 - (k - .8) * 3.4 : 1), i % 2 ? D : M, 14, 9, [.3, 1], true) })],
    twin: () => [base(), ...bang(), ...side(), ...two(s => [e(.13, s * .57, .14, -.08, 1, 1, 1), rot(tor(.09, .035, 0xe5304a, s * .6, .08, -.08), PI / 2, 0, 0), ...tail(s * .66, .08, -.08, .3, s * .22)])],
    pony: () => [base(), ...sweep(), ...side(), e(.14, 0, .3, -.53, 1, 1, 1), rot(tor(.1, .035, 0x3b6fd6, 0, .27, -.6), PI / 2.6), ...tail(0, .24, -.64, .5)],
    bun: () => [base(), ...bang(), ...side(), e(.21, 0, .6, -.12, 1, .92, 1), rot(tor(.16, .045, 0xf2b52a, 0, .47, -.1), PI / 2 - .2), ...[0, 1, 2].map(i => { const q = mesh(new THREE.TorusGeometry(.13, .055, 8, 22, PI * 1.3), D, 0, .62, -.12); q.rotation.set(PI / 2, 0, i * 2.1); q.position.y += i * .05; return q })],
    puff: () => [base(), ...side(), ...two(s => [...Array(26)].map((_, i) => { const y = 1 - i / 13, a = i * 2.4, q = Math.sqrt(Math.max(0, 1 - y * y)); return cu(.105, s * .39 + Math.sin(a) * q * .2, .52 + y * .2, -.12 + Math.cos(a) * q * .2, V(Math.sin(a) * q, y, Math.cos(a) * q)) }).concat(e(.22, s * .39, .52, -.12, 1, 1, 1), rot(tor(.14, .035, 0xe5534b, s * .31, .37, -.1), PI / 2, s * .6, 0)))],
    curl: () => [cap(.76, .54), ...[...Array(84)].map((_, i) => { const y = 1 - i / 84 * 1.12, a = i * 2.4, q = Math.sqrt(1 - y * y), z = Math.cos(a) * q; return y < .55 && z > .18 ? null : cu(.1 + (i % 3) * .012, Math.sin(a) * q * .525, y * .525 + .02, z * .5 - .03, V(Math.sin(a) * q, y, z)) }).filter(Boolean)],
    perm: () => [cap(.76, .6), ...[...Array(72)].map((_, i) => { const y = 1 - i / 72 * 1.28, a = i * 2.4, q = Math.sqrt(1 - y * y), z = Math.cos(a) * q; return y < .62 && z > .2 ? null : cu(.122 + (i % 3) * .014, Math.sin(a) * q * .55, y * .545 + .02, z * .53 - .05, V(Math.sin(a) * q, y, z)) }).filter(Boolean)],
    bald: () => [...[...Array(17)].map((_, i) => { const a = 1.28 + i / 16 * (PI * 2 - 2.56); return e(.1 + (i % 2) * .014, Math.sin(a) * .485, .03 + (i % 3) * .03, Math.cos(a) * .47, 1, 1.35, 1) })]
  }[st]();
}
const EXTRA = {
  glass: f => [...two(s => { const p = onF(f.o, s * .182, .012, .058), q = tor(.112, .0115, 0x33405a, p.x, p.y, p.z, PI * 2, .35); q.rotation.y = s * .16; q.scale.y = .94; return q }), strand([V(-.075, .03, .5), V(0, .05, .525), V(.075, .03, .5)], .011, mat(0x33405a, .35)), ...two(s => strand([V(s * .292, .03, .455), V(s * .44, .04, .3), V(s * .5, .03, .05), V(s * .5, -.03, -.05)], .0105, mat(0x33405a, .35)))],
  bow: () => [at(G(...two(s => el(.1, 0xe5304a, s * .1, 0, 0, 1.2, .8, .5)), el(.05, 0xe5304a, 0, 0, .04)), 0, .56, .16)],
  band: f => [rot(tor(f.st === 'bob' ? .575 : .552, .036, f.w === 'dress' ? 0xe5534b : 0xffd23f, 0, .02, .04, PI), -.12, 0, 0)],
  stache: f => two(s => [0, 1, 2, 3, 4].map(i => strand([onF(f.o, s * .012, -.115 - i * .006, .012), onF(f.o, s * (.06 + i * .006), -.128 - i * .009, .026), onF(f.o, s * (.15 - i * .012), -.135 - i * .016, .012)], tip(.024, .08), i % 2 ? hairM(dk(f.h, .9)) : hairM(f.h), 12, 8, [.3, 1], true))),
  chef: () => [mesh(cyl(.42, .4, .26, 28), mat(0xffffff, .8), 0, .5, -.06), ...[0, 1, 2, 3, 4, 5].map(i => el(.23, 0xffffff, Math.sin(i * 1.047) * .25, .72, Math.cos(i * 1.047) * .25 - .06)), el(.28, 0xffffff, 0, .82, -.06)],
  cap: f => [(() => { const m = mesh(new THREE.SphereGeometry(.56, 30, 16, 0, PI * 2, 0, PI * .5), mat(f.c, .7), 0, .16, -.03); m.scale.y = .86; return m })(), (() => { const m = mesh(cyl(.36, .36, .04, 28), mat(dk(f.c), .7), 0, .2, .42); m.scale.z = .75; m.rotation.x = .16; return m })(), at(star(.09, 0xffffff, .02), 0, .4, .5)]
};
/* 얼굴 겉면에 붙는 조각: 가로 -w~w, 위·아래 선이 top(x)·bot(x) */
const patchF = (o, w, top, bot, l, M) => mesh(grid(22, 8, (u, v) => { const x = -w + 2 * w * u, a = bot(x), b = top(x), p = onF(o, x, a + (b - a) * v, l); return [p.x, p.y, p.z] }), M, 0, 0, 0, false);
const lineF = (o, L, R, M, l = 0, n = 16) => strand(L.map(([x, y, q = 0]) => onF(o, x, y, l + q)), R, M, n, 8);
function faceH(f) {
  const o = f.o, SK = skinM(f), girl = 'dress over'.includes(f.w) || ['bob', 'pony', 'perm', 'twin', 'puff', 'bun'].includes(f.st), deep = f.s === S4, brow = f.st === 'bald' ? hairM(0xc4c4ca) : hairM(dk(f.h, f.st === 'perm' ? .8 : .9)), lip = new THREE.Color(f.s).lerp(new THREE.Color(deep ? 0x8a2f2c : 0xd8565a), girl ? .55 : .34).getHex(), LP = mat(lip, .5), sd = mat(dk(f.s, deep ? .72 : .82), .8);
  const g = [mesh(grid(96, 72, (u, v) => { const k = u * 2 - 1, a = PI * (.42 * k + .58 * k * k * k), t = (1 - v) * PI * .998 + .003, p = skull(o, a, t); return [...p, .25 + a / (2 * PI), 1 - t / PI] }, true), SK, 0, 0, 0)];
  if (f.st !== 'bob') g.push(...two(s => [el(.085, f.s, s * .488, -.03, -.01, .5, 1.12, .74, .65), strand([V(s * .488, .0, .052), V(s * .52, .075, .03), V(s * .54, .06, -.045), V(s * .535, -.03, -.06), V(s * .505, -.115, -.01), V(s * .49, -.11, .03)], k => .017 + .007 * Math.sin(k * PI), mat(f.s, .65), 18, 8), el(.036, dk(f.s, .76), s * .524, -.022, .0, .35, 1.2, .8), strand([V(s * .525, .03, .025), V(s * .533, .0, -.012), V(s * .525, -.05, .012)], .011, mat(f.s, .65), 8, 7)]));
  /* 눈썹: 여러 올이 겹친 모양 */
  const th = f.st === 'bald' ? .019 : girl ? .0105 : .016, by = o === 'kid' ? .175 : .165; g.push(...two(s => [0, 1, 2].map(i => lineF(o, [[s * (.1 + i * .012), by - .008 - i * .003], [s * (.17 + i * .012), by + .022 - i * .005], [s * (.275 - i * .012), by - .004 - i * .004]], tip(th * (1 - i * .16), .12), brow, .004))));
  /* 콧구멍 */
  g.push(...two(s => { const p = onF(o, s * .026, -.106, -.002), q = el(.0105, dk(f.s, .5), p.x, p.y, p.z, 1.15, .55, .5); return q }));
  /* 입 */
  if (f.m === 'open') { const w = o === 'kid' ? .098 : .105, top = x => -.2 - .018 * (1 - (x / w) ** 2) + .012 * (x / w) ** 2, bot = x => top(x) - .078 * Math.pow(Math.max(0, 1 - (x / w) ** 2), .62), at2 = (fn, xs) => xs.map(x => [x * w, fn(x * w)]), xs = [-1, -.72, -.4, 0, .4, .72, 1];
    g.push(patchF(o, w * .985, top, bot, .003, mat(0x6a1f22, .5)), patchF(o, w * .82, x => top(x) - .001, x => Math.max(bot(x), top(x) - .024), .0065, mat(0xffffff, .3)), patchF(o, w * .56, x => bot(x) + .032 * Math.pow(Math.max(0, 1 - (x / (w * .56)) ** 2), .5), x => bot(x) + .003, .006, mat(0xe8787a, .5)),
      lineF(o, at2(x => top(x) + .004 - .006 * gs(x, .014), xs), k => .0045 + .0065 * Math.sin(k * PI), LP, .002, 26), lineF(o, at2(x => bot(x) - .004, xs), k => .004 + .009 * Math.sin(k * PI) ** 1.4, LP, .002, 26)) }
  else g.push(...((w, y) => [lineF(o, [[-w, y + .02], [-w * .6, y - .006], [0, y - .017], [w * .6, y - .006], [w, y + .02]], k => .0025 + .0035 * Math.sin(k * PI), mat(dk(lip, .5), .6), .0085, 24), lineF(o, [[-w * .88, y + .015], [-w * .4, y + .006], [-.012, y + .003], [.012, y + .003], [w * .4, y + .006], [w * .88, y + .015]], k => .002 + .0095 * Math.sin(k * PI), LP, .001, 26), lineF(o, [[-w * .75, y - .004], [0, y - .036], [w * .75, y - .004]], k => .002 + .0135 * Math.sin(k * PI) ** 1.3, LP, 0, 24)])(.1, -.205));
  g.push(...two(s => { const p = onF(o, s * (f.m === 'open' ? .118 : .112), f.m === 'open' ? -.186 : -.183, -.0075); return el(.009, dk(f.s, .86), p.x, p.y, p.z, 1, 1.4, .6) }));
  return g;
}
/* 눈만 따로 묶음: 깜박일 때 위아래로 접힘 */
function eyesH(f) {
  const o = f.o, kid = o === 'kid', girl = 'dress over'.includes(f.w) || ['bob', 'pony', 'perm', 'twin', 'puff', 'bun'].includes(f.st), W = kid ? .088 : .076, H = kid ? .1 : f.o === 'old' ? .07 : girl ? .088 : .08, ink = mat(0x2a1a16, .7), skin = mat(f.s, .65), sd = mat(dk(f.s, .8), .75);
  return two(s => { const c = onF(o, s * .182, .012, 0), z = .05, S = (x, y, k = 1) => V(x * k, y * k, z * Math.sqrt(Math.max(0, 1 - (x / W) ** 2 - (y / H) ** 2)) * k);
    const ball = mesh(grid(26, 26, (u, v) => { const a = u * PI * 2, r = Math.sin(v * PI / 2), x = -Math.cos(a) * r, y = -Math.sin(a) * r; return [x * W, y * H, Math.sqrt(Math.max(0, 1 - r * r)) * z, .5 + x * .5 - s * .03, .5 + y * .5] }, true), eyeM(f.h === BR ? 0x8a5228 : 0x5a3420), 0, 0, 0, false);
    const arc = (a0, a1, k, n = 9) => [...Array(n)].map((_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * PI / 180; return V(Math.cos(a) * W * k, Math.sin(a) * H * k, .012) });
    const up = girl ? .0125 : .0085, e = G(ball, strand(arc(-4, 184, 1.0), k => .003 + up * Math.pow(Math.sin(PI * (.04 + k * .92)), .6), ink, 26, 8), strand(arc(200, 340, 1.0), k => .0015 + .0035 * Math.sin(k * PI), sd, 18, 7), strand(arc(14, 166, 1.22), k => .0015 + .0045 * Math.sin(k * PI), sd, 18, 7));
    if (girl) [[14, .04], [32, .042], [50, .034]].forEach(([d, l]) => { const a = (s > 0 ? d : 180 - d) * PI / 180, x = Math.cos(a), y = Math.sin(a); e.add(strand([V(x * W, y * H, .014), V(x * (W + l * .6), y * H + l * .25, .024), V(x * (W + l * .9), y * H + l * .75, .026)], k => .0062 * (1 - k) + .0008, ink, 8, 6)) });
    e.position.set(c.x, 0, c.z - .013); e.rotation.set(-.02, s * .3, 0); return e });
}
/* ── 몸 ── 체형: 엉덩이·허리·가슴·어깨 반지름, 앞뒤 두께, 배 */
const BUILD = { kid: [.335, .325, .315, .3, .86, .012], boy: [.33, .325, .335, .335, .8, 0], man: [.345, .35, .365, .365, .8, .008], big: [.39, .415, .4, .37, .88, .035], fit: [.33, .33, .385, .4, .78, 0], lady: [.35, .3, .33, .315, .8, 0], old: [.365, .37, .355, .32, .86, .018] };
export function human(i) {
  const f = FOLK[i % FOLK.length], X = f.x || [], g = new THREE.Group(), body = new THREE.Group(), c = f.c, chef = X.includes('chef'), m = f.p ? CLOTH[f.p](c) : mat(c, .8), d = mat(dk(c), .8), ln = mat(dk(c, .84), .85), sk = mat(f.s, .65), dress = f.w === 'dress', kid = f.o === 'kid', pants = mat(f.b || 0x3a4a6a, .85), pd = mat(dk(f.b || 0x3a4a6a, .8), .85), wh = mat(0xffffff, .8), B = BUILD[f.o]; g.add(body);
  const tee = f.b === 0x8a5bc9 ? 0xc9a8ee : 0x8fc4e8, top = f.w === 'over' ? CLOTH.stripe(tee) : m, sl = f.w === 'over' ? mat(tee, .8) : m, half = f.w === 'tee' || f.w === 'over' || dress;
  /* 몸통: 높이마다 반지름을 매끈하게 이음 */
  const pr = (dress ? [[.56, .53], [.7, .49], [.88, .4], [1.06, B[1] * .98], [1.24, B[2]], [1.4, B[3]], [1.49, B[3] * .8], [1.555, .16], [1.58, .1]] : [[.76, B[0] * 1.05], [.84, B[0] * 1.045], [.98, B[1]], [1.2, B[2]], [1.38, B[3]], [1.46, B[3] * .93], [1.53, B[3] * .64], [1.57, .15], [1.6, .1]]), sp = new THREE.SplineCurve(pr.map(([y, r]) => new THREE.Vector2(r, y))), tab = sp.getPoints(160), y0 = pr[0][0], rad = y => { let k = tab.findIndex(p => p.y >= y); if (k <= 0) return k ? tab[160].x : tab[0].x; const a = tab[k - 1], b = tab[k]; return a.x + (b.x - a.x) * (y - a.y) / (b.y - a.y || 1) };
  const fold = (a, y) => dress ? .034 * sst(1.02, .6, y) * Math.sin(a * 13) + .005 * gs(y - 1.1, .05) * Math.sin(a * 24) : .008 * gs(y - .93, .075) * Math.sin(y * 74 + Math.sin(a * 3) * 2.4) * (.5 + .5 * Math.abs(Math.sin(a))) + .006 * gs(y - 1.36, .1) * Math.sin(a * 9 + y * 20) * Math.abs(Math.sin(a));
  const pt = (a, y, l = 0) => { const r = rad(y) + fold(a, y) + l, z = Math.cos(a) * r * B[4]; return V(Math.sin(a) * r, y, z + (z > 0 ? B[5] * gs(y - 1.02, .16) * 1.6 : 0)) };
  const torso = mesh(grid(dress ? 120 : 72, 44, (u, v) => { const a = u * PI * 2 - PI, p = tab[Math.round(v * 160)], q = pt(a, p.y); return [q.x, q.y, q.z, u, v] }, true), top);
  /* 몸통 겉에 붙는 옷감 조각(가장자리는 안으로 말아 두께가 보임) */
  const onB = (x, y, l = 0) => { const r = rad(y) + l; return pt(Math.asin(Math.max(-1, Math.min(1, x / r))), y, l) };
  const cut = (L, R, a, b, l, M, uv = 1) => mesh(grid(16, 16, (u, v) => { const y = a + (b - a) * v, x = L(y) + (R(y) - L(y)) * u, e = Math.min(u, v, 1 - u, 1 - v) < .02 ? -.004 : l, p = onB(x, y, e); return [p.x, p.y, p.z, u * uv, v * uv] }), M), box = (x, y, w, h, l, M) => cut(() => x - w / 2, () => x + w / 2, y - h / 2, y + h / 2, l, M), seam = (L, r, M, l = .002) => strand(L.map(([x, y]) => onB(x, y, l)), r, M, 20, 7), ring = (y, r, M, l = 0, a0 = -PI, a1 = PI) => strand([...Array(33)].map((_, k) => pt(a0 + (a1 - a0) * k / 32, y, l)), r, M, 64, 8);
  const btn = (L, col, x = 0) => L.flatMap(y => { const p = onB(x, y, .012), q = rot(mesh(cyl(.0215, .0235, .014, 18), mat(col, .4), p.x, p.y, p.z), PI / 2), r = rot(tor(.014, .0035, dk(col, .8), p.x, p.y, p.z + .008)); return [q, r] });
  const collar = (M, w = .18, h = .14) => two(s => { const t = y => Math.min(1, Math.max(0, (1.535 - y) / h)), a = y => .006 + t(y) ** 1.3 * w * .42, b = y => w + (w * .46 - w) * t(y) ** 1.5; return s > 0 ? cut(a, b, 1.535 - h, 1.535, .028, M) : cut(y => -b(y), y => -a(y), 1.535 - h, 1.535, .028, M) });
  const hip = () => [mesh(grid(56, 14, (u, v) => { const a = u * PI * 2 - PI, y = .55 + v * .3, r = (v < .45 ? .24 + sst(0, .45, v) * (B[0] * 1.02 - .24) : B[0] * 1.02) + .004 * Math.sin(a * 9 + v * 8); return [Math.sin(a) * r, y, Math.cos(a) * r * B[4], u, v] }, true), pants), mesh(cyl(.2, .2, .02, 20), pants, 0, .555, 0), strand([V(0, .8, B[0] * B[4] + .012), V(0, .68, B[0] * B[4] + .008), V(0, .57, .2)], .005, pd)];
  const yT = 1.38, trim = {
    dress: () => [ring(.575, .017, wh, .004), ring(.66, .008, wh, .006), ring(1.065, .03, mat(dk(c), .8), .004), ...two(s => { const q = el(.07, dk(c), s * .075, 1.05, rad(1.06) * B[4] + .045, 1.2, .72, .42); q.rotation.z = s * .3; return [q, strand([onB(s * .02, 1.04, .05), onB(s * .07, .95, .05), onB(s * .1, .85, .03)], k => .02 + k * .008, mat(dk(c), .8), 10, 8)] }), el(.028, dk(c, .62), 0, 1.055, rad(1.06) * B[4] + .066), ...collar(wh, .17, .11), ...btn([1.3, 1.2], 0xffffff)],
    tee: () => [...hip(), ring(.775, .009, ln, .003), at(star(.115, 0xffffff, .02), 0, 1.17, onB(0, 1.25, .014).z), ring(1.535, .021, wh, -.01)],
    over: () => [...hip(), cut(y => -.2 + (y - .84) * .08, y => .2 - (y - .84) * .08, .8, 1.24, .02, pants), ring(.85, .026, pd, .004), ...two(s => [strand([onB(s * .15, 1.2, .024), onB(s * .165, 1.36, .02), V(s * .175, 1.53, .07), V(s * .165, 1.5, -.14), onB(s * .12, 1.3, .01).setZ(-rad(1.3) * B[4] - .012), V(s * .08, .9, -rad(.95) * B[4] - .014)], .03, pants, 36, 8), (() => { const p = onB(s * .152, 1.2, .055), q = rot(mesh(cyl(.03, .03, .016, 20), mat(0xffd23f, .35, .3), p.x, p.y, p.z), PI / 2); return q })()]), box(0, 1.03, .2, .15, .03, pd), seam([[-.1, 1.085], [.1, 1.085]], .004, mat(0xf2d9a0, .8), .034), seam([[-.165, 1.215], [0, 1.22], [.165, 1.215]], .004, mat(0xf2d9a0, .8), .024)],
    shirt: () => [...hip(), ring(.785, .027, mat(0x4a3020, .55), .004), mesh(rbox(.1, .07, .02, .012), mat(0xe0b84a, .3, .5), 0, .785, onB(0, .785, .034).z), mesh(rbox(.06, .035, .022, .006), mat(0x4a3020, .55), 0, .785, onB(0, .785, .035).z), ...(chef ? [seam([[.1, .87], [.1, 1.2], [.07, 1.46]], .006, mat(0xdcdce4, .8)), ...btn([.95, 1.08, 1.21, 1.34], 0x3a4a6a, -.075), ...btn([.95, 1.08, 1.21, 1.34], 0x3a4a6a, .06)] : [cut(() => -.034, () => .034, .86, 1.49, .008, ln), box(.18, 1.22, .13, .13, .009, ln), seam([[.12, 1.262], [.24, 1.262]], .005, d, .011), ...btn([.93, 1.05, 1.17, 1.29, 1.41], 0xffffff)]), ...collar(chef ? mat(0xe5534b, .8) : f.p === 'knit' ? wh : f.p === 'check' ? wh : mat(new THREE.Color(c).lerp(new THREE.Color(0xffffff), .25).getHex(), .8)), ...(f.nm === '선생님' ? [box(-.19, 1.25, .14, .05, .014, wh), seam([[-.24, 1.25], [-.14, 1.25]], .004, mat(0x4a4a5a, .8), .017)] : [])],
    hood: () => [...hip(), ring(.79, .03, d, .002), rot(tor(.2, .062, c, 0, 1.55, -.02), PI / 2 - .16), mesh(grid(24, 12, (u, v) => { const a = u * PI * 2, t = v * PI; return [Math.sin(t) * Math.cos(a) * .27, 1.44 + Math.cos(t) * .17, -.24 + Math.sin(t) * Math.sin(a) * -.11] }, true), m), cut(y => -.2 + sst(.98, 1.1, y) * .055, y => .2 - sst(.98, 1.1, y) * .055, .85, 1.1, .014, ln), ...two(s => [seam([[s * .2, .9], [s * .2, .98], [s * .146, 1.095]], .006, d, .015), strand([V(s * .07, 1.5, rad(1.45) * B[4] - .02), onB(s * .075, 1.4, .016), onB(s * .08, 1.24, .014)], .0095, wh, 14, 8), (() => { const p = onB(s * .08, 1.225, .014); return el(.015, 0xffffff, p.x, p.y, p.z, 1, 1.5, 1) })()])],
    vest: () => [...hip(), ring(.785, .022, d, .002), cut(y => -.055 - sst(1.0, 1.5, y) * .075, y => .055 + sst(1.0, 1.5, y) * .075, .92, 1.52, .004, mat(0xfff4e0, .85)), ...two(s => seam([[s * .02, .8], [s * .045, .92], [s * .075, 1.12], [s * .12, 1.36], [s * .14, 1.5]], .02, d, .006)), ...btn([1.05, 1.17, 1.29], 0xe8d8b8).filter((_, k) => k % 2 === 0), ...btn([.87], 0xf2d9a0), ...two(s => [box(s * .2, .97, .13, .12, .008, ln), seam([[s * .2 - .065, 1.03], [s * .2 + .065, 1.03]], .009, d, .01)]), ...collar(mat(0xfff4e0, .85), .17, .1)]
  }[f.w]();
  /* 팔: 살짝 굽은 팔꿈치와 소매 주름, 손바닥·손가락 */
  const AW = f.o === 'fit' ? 1.14 : f.o === 'big' ? 1.12 : kid ? .92 : f.o === 'lady' ? .88 : 1, arms = [-1, 1].map(s => {
    const P = [V(-s * .075, .06, 0), V(s * .006, -.03, 0), V(s * .03, -.24, -.012), V(s * .012, -.5, .06)], bump = (k, w) => .005 * Math.sin(k * 60 + 2.4 * Math.sin(w * PI * 2)) * (gs(k - .55, .09) + .7 * gs(k - .88, .06)), arm = strand(P, (k, w) => AW * (half ? (k < .16 ? .05 + k * .24 : k < .5 ? .092 - k * .02 : .086 - gs(k - .62, .1) * -.004 - (k - .5) * .05) : (k < .16 ? .112 * Math.sqrt(1 - (1 - k / .16) ** 2 * .75) : .112 - (k - .16) * .03) + bump(k, w)), half ? sk : m, 34, 18, [.4, .5]);
    const L = [arm]; if (half) L.push(strand([V(-s * .09, .06, 0), V(s * .004, -.02, 0), V(s * .022, dress ? -.13 : -.17, -.002)], (k, w) => AW * (dress ? .075 + .062 * Math.sin(PI * Math.min(1, .1 + k * .8)) + .004 * Math.sin(w * PI * 24) : .118 * Math.sqrt(1 - Math.max(0, 1 - k / .35) ** 2 * .75) + k * .004), sl, 18, dress ? 36 : 18, [.4, .25]), (() => { const q = rot(tor(AW * (dress ? .098 : .122), .012, dress ? 0xffffff : f.w === 'over' ? 0xffffff : dk(c), s * .022, dress ? -.13 : -.168, -.002), PI / 2); return q })()); else { const q = strand([V(s * .016, -.44, .046), V(s * .012, -.51, .062)], k => AW * .098, f.w === 'vest' || f.w === 'hood' ? d : f.p === 'check' || f.p === 'knit' ? ln : d, 6, 18); L.push(q) }
    const hx = s * .01, hy = -.6, hz = .085, palm = el(.066, f.s, hx, hy, hz, .68, 1.18, 1, .65); palm.rotation.x = -.25; L.push(strand([V(hx, -.49, .06), V(hx, -.56, .078)], .05, sk, 6, 12), palm);
    [-1.5, -.5, .5, 1.5].forEach((k, j) => { const l = [.072, .088, .092, .08][j]; L.push(strand([V(hx, hy - .035, hz + .004 + k * .026), V(hx - s * .004, hy - .06 - l * .45, hz + .014 + k * .03), V(hx - s * .024, hy - .055 - l, hz + .016 + k * .028)], q => .0205 * (q > .8 ? 1 - (q - .8) * 3.2 : 1), sk, 10, 9)) });
    L.push(strand([V(hx - s * .012, hy + .02, hz + .045), V(hx - s * .032, hy - .025, hz + .083), V(hx - s * .04, hy - .078, hz + .086)], q => .0235 * (q > .78 ? 1 - (q - .78) * 3 : 1), sk, 10, 9)); return at(G(pack(G(...L))), s * (B[3] + .02), 1.39, 0) });
  /* 다리: 무릎 주름·바짓단, 신발 */
  const LW = f.o === 'big' ? 1.14 : kid ? .94 : f.o === 'lady' ? .92 : 1, up = mat(kid ? 0xffffff : dress ? 0x9a4a3a : 0x5a4030, .5), sole = mat(kid ? c : 0xe8e0d4, .8), lace = mat(kid ? c : 0xe8dccb, .8), legs = [-1, 1].map(s => {
    const L = [strand([V(0, .06, 0), V(0, -.16, .012), V(0, -.36, 0), V(0, -.56, -.004)], (k, w) => LW * (dress ? .1 - k * .035 + .012 * gs(k - .62, .13) : .15 - k * .034 + (.0045 * Math.sin(k * 44 + 2.2 * Math.sin(w * PI * 2 + s)) * (gs(k - .58, .07) + gs(k - .93, .07)))), dress ? sk : pants, 34, 18)];
    if (dress) L.push(strand([V(0, -.4, 0), V(0, -.57, -.004)], k => .083 + .004 * Math.sin(k * 40), wh, 18, 18), rot(tor(.083, .014, kid ? c : 0xffffff, 0, -.4, 0), PI / 2)); else L.push(rot(tor(LW * .117, .015, dk(f.b, .82), 0, -.55, -.004), PI / 2));
    L.push(mesh(grid(34, 18, (u, v) => { const a = u * PI * 2, t = v * PI, x = Math.sin(t) * Math.cos(a), y = Math.cos(t), z = -Math.sin(t) * Math.sin(a), l = z > 0 ? .2 : .115; return [x * .106 * (1 + .1 * sst(0, 1, z)), Math.max(-.045, y * (.098 - .034 * sst(0, 1, z))) - .605, .02 + z * l] }, true), up), mesh(grid(34, 8, (u, v) => { const a = u * PI * 2, z = -Math.sin(a), e = v < .15 || v > .85 ? .95 : 1; return [Math.cos(a) * .116 * e * (1 + .1 * sst(0, 1, z)) * (v === 0 || v === 1 ? 0 : 1), -.7 + v * .058, .02 + z * (z > 0 ? .213 : .127) * e * (v === 0 || v === 1 ? 0 : 1)] }, true), sole), ...[0, 1, 2].map(k => strand([V(-.045, -.542 - k * .012, .07 + k * .036), V(0, -.527 - k * .013, .074 + k * .036), V(.045, -.542 - k * .012, .07 + k * .036)], .0075, lace, 8, 7))); return at(G(pack(G(...L))), s * (dress ? .14 : .165), .7, 0) });
  const face = pack(G(...faceH(f), ...hair(f.st, f.h), ...X.flatMap(x => EXTRA[x](f)))), eyes = G(pack(G(...eyesH(f)))), head = G(face, eyes); eyes.position.y = .012; const hs = kid ? 1.1 : f.o === 'boy' ? 1 : .96; head.scale.setScalar(hs); head.position.y = 1.6 + hs * .47;
  body.add(...legs, ...arms, pack(G(torso, ...trim, strand([V(0, 1.48, -.01), V(0, 1.58, 0), V(0, 1.7, .01)], k => (kid || f.o === 'lady' ? .105 : f.o === 'fit' || f.o === 'big' ? .145 : .125) * (1 + .12 * (1 - k)), sk, 8, 20))), head); arms.forEach((a, j) => a.rotation.z = (j ? 1 : -1) * (dress ? .24 : .16));
  const bag = G(mesh(rbox(.46, .5, .26, .03), mat(0xd9a566, .9), 0, -.36, 0), tor(.12, .02, 0x8a5a2a, 0, -.1, 0), at(star(.1, c, .02), 0, -.36, .13)); bag.position.set(0, -.6, .08); bag.visible = false; arms[1].add(bag);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.56, 28), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .16, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.y = .02; g.add(sh);
  g.userData = { body, legs, arms, head, bag, eyes, nm: f.nm, ph: i * 1.7 }; g.traverse(q => { if (q.isMesh && q !== sh) q.castShadow = true });
  const o = new THREE.Group(); g.scale.setScalar(f.k); o.add(g); o.userData = g.userData; return o; /* 게임이 크기를 바꿔도 키 차이가 남도록 한 겹 더 감쌈 */
}
/* 살아 있는 느낌: 3~4초마다 눈을 깜박임. 동물 손님에게는 아무 일도 하지 않음 */
export function blink(p, t) { const e = p && p.userData.eyes; if (!e) return; const k = (t + p.userData.ph) % 3.7; e.scale.y = k < .16 ? Math.max(.08, Math.abs(k - .08) / .08) : 1 }
