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
/* k 키(아이 .9 안팎, 어른 1.1) · s 살빛 · h 머리 색 · st 머리 모양 · c 옷 색 · w 옷(dress·tee·over·shirt·hood·vest) · b 바지 색 · x 덧붙임 */
export const FOLK = [
  { nm: '아이', k: .92, s: S1, h: BK, st: 'twin', c: 0xf27a9a, w: 'dress', p: 'dots', x: ['bow'] },
  { nm: '아저씨', k: 1.1, s: S2, h: BK, st: 'short', c: 0x3b8fe0, p: 'check', w: 'shirt', b: 0x3a4a6a, x: ['glass'] },
  { nm: '아주머니', k: 1.06, s: S1, h: BR, st: 'bob', c: 0xf2c230, p: 'knit', w: 'shirt', b: 0x6a5a8a },
  { nm: '오빠', k: 1.02, s: S2, h: BR, st: 'spiky', c: 0x3da35d, w: 'hood', b: 0x3a4a6a },
  { nm: '할머니', k: .98, s: S1, h: GR, st: 'perm', c: 0xc25a6a, p: 'knit', w: 'vest', b: 0x5a4a5a, x: ['glass'] },
  { nm: '할아버지', k: 1.02, s: S2, h: WH, st: 'bald', c: 0x4f8f8f, p: 'knit', w: 'vest', b: 0x5a4a3a, x: ['stache'] },
  { nm: '아이', k: .88, s: S3, h: BK, st: 'bun', c: 0x8a5bc9, w: 'over', b: 0x8a5bc9 },
  { nm: '요리사 아저씨', k: 1.1, s: S1, h: BK, st: 'short', c: 0xf4f4f6, w: 'shirt', b: 0x3a3a46, x: ['chef'] },
  { nm: '아이', k: .9, s: S1, h: BR, st: 'bob', c: 0x5ab46a, w: 'over', b: 0x4a78b8, x: ['band'] },
  { nm: '운동하는 아저씨', k: 1.12, s: S4, h: BK, st: 'curl', c: 0xe5534b, w: 'tee', b: 0x2c3448 },
  { nm: '선생님', k: 1.07, s: S2, h: BK, st: 'pony', c: 0x4a78b8, w: 'shirt', b: 0x2c3448, x: ['glass'] },
  { nm: '집배원 아저씨', k: 1.09, s: S2, h: BK, st: 'under', c: 0xe8663d, w: 'shirt', b: 0x3a4a6a, x: ['cap'] },
  { nm: '언니', k: 1.02, s: S4, h: BK, st: 'puff', c: 0xf2b52a, w: 'dress', p: 'dots', x: ['band'] },
  { nm: '삼촌', k: 1.1, s: S1, h: BR, st: 'part', c: 0x5a9ad8, w: 'hood', b: 0x7a6248 }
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
/* 머리통 반지름 .5, 앞은 +z */
function hair(st, c) {
  const M = hairM(c), D = hairM(dk(c, .86)), cap = (a, th, k = 1.07) => { const m = mesh(new THREE.SphereGeometry(.5 * k, 40, 24, 0, PI * 2, 0, PI * th), M, 0, .02, -.02); m.rotation.x = -a; m.scale.set(1.01, 1.02, .98); return m };
  const e = (r, x, y, z, a, b, d, rz = 0) => { const q = mesh(new THREE.SphereGeometry(r, 26, 18), M, x, y, z); q.scale.set(a, b, d); q.rotation.z = rz; return q };
  /* 가닥: 머리 겉면을 따라 내려오며 끝이 뾰족해짐. a0→a1 옆 각도, t0→t1 정수리에서 내려온 각도 */
  const lock = (a0, a1, t0, t1, r, R = .53, m = M) => { const P = [], n = 9; for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + (a1 - a0) * k, t = t0 + (t1 - t0) * k; P.push(new THREE.Vector3(Math.sin(a) * Math.sin(t) * R, Math.cos(t) * R + .02, Math.cos(a) * Math.sin(t) * R * .97 - .01)) } const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 14, r, 9), q = g.attributes.position, C = new THREE.CatmullRomCurve3(P), v = new THREE.Vector3(); for (let i = 0; i < q.count; i++) { const k = Math.floor(i / 10) / 14, s = k < .25 ? .45 + k * 2.2 : Math.pow(1 - (k - .25) / .75, .62) * .98 + .02, o = C.getPointAt(Math.min(1, k)); v.fromBufferAttribute(q, i).sub(o).multiplyScalar(s).add(o); q.setXYZ(i, v.x, v.y, v.z) } const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * .3, u.getX(i)); g.computeVertexNormals(); return mesh(g, m) };
  const base = () => cap(.62, .56), bang = () => [-.92, -.62, -.34, -.06, .22, .5, .8].map((a, i) => lock(a * .45 + .1, a, .3, 1.16 + (i % 2) * .07 + Math.abs(a) * .12, .1, .515, i % 2 ? D : M)), side = () => two(s => [lock(s * 1.05, s * 1.3, .75, 1.66, .07, .5), lock(s * 1.3, s * 1.46, .75, 1.6, .06, .505, D)]);
  const sweep = () => [[.55, -.95, 1.3], [.5, -.62, 1.16], [.48, -.3, 1.06], [.46, .02, 1.0], [.5, .4, 1.0], [.6, .78, 1.08], [.7, 1.08, 1.25]].map(([a, b, t], i) => lock(a, b, .42, t, .115, .52, i % 2 ? D : M));
  const tail = (x, y, z, h, s = 0) => [[0, 0], [.07, .03], [-.07, .03], [0, -.07]].map(([dx, dz], i) => { const q = mesh(new THREE.CapsuleGeometry(.085, h, 6, 14), i % 2 ? D : M, x + dx, y - h / 2 - Math.abs(dx) * .6, z + dz); q.rotation.z = s + dx * 1.4; q.scale.set(1, 1, .95); return q });
  return {
    short: () => [base(), ...bang(), ...side()],
    under: () => [base(), ...two(s => [lock(s * 1.15, s * 1.33, 1.3, 1.78, .055, .49), lock(s * 1.0, s * 1.22, 1.3, 1.62, .05, .49, D)])], /* 모자 밑 */
    part: () => [base(), ...sweep(), ...side()],
    spiky: () => [base(), ...side(), ...bang(), ...[-2, -1, 0, 1, 2].flatMap(i => [.2, -.08].map((z, j) => { const q = mesh(new THREE.ConeGeometry(.11, .34, 12), j ? D : M, i * .15, .55 - Math.abs(i) * .06, z); q.rotation.set(j ? .1 : .5, 0, -i * .3); return q }))],
    bob: () => [cap(.62, .6, 1.1), ...bang(), ...two(s => [1.12, 1.42, 1.75, 2.1].map((a, i) => { const q = mesh(new THREE.CapsuleGeometry(.105, .42, 6, 16), i % 2 ? D : M, Math.sin(a) * s * .49, -.2, Math.cos(a) * .47 - .03); q.rotation.set(-Math.cos(a) * .12, 0, s * .1); return q })), ...[-.55, -.2, .2, .55].map((a, i) => mesh(new THREE.CapsuleGeometry(.13, .38, 6, 16), i % 2 ? D : M, Math.sin(a) * .46, -.2, -Math.cos(a) * .45))],
    twin: () => [base(), ...bang(), ...side(), ...two(s => [e(.13, s * .57, .14, -.08, 1, 1, 1), rot(tor(.09, .035, 0xe5304a, s * .6, .08, -.08), PI / 2, 0, 0), ...tail(s * .66, .08, -.08, .3, s * .22)])],
    pony: () => [base(), ...sweep(), ...side(), e(.14, 0, .3, -.53, 1, 1, 1), rot(tor(.1, .035, 0x3b6fd6, 0, .27, -.6), PI / 2.6), ...tail(0, .24, -.64, .5)],
    bun: () => [base(), ...bang(), ...side(), e(.21, 0, .6, -.12, 1, .92, 1), rot(tor(.16, .045, 0xf2b52a, 0, .47, -.1), PI / 2 - .2), ...[0, 1, 2].map(i => { const q = mesh(new THREE.TorusGeometry(.13, .055, 8, 22, PI * 1.3), D, 0, .62, -.12); q.rotation.set(PI / 2, 0, i * 2.1); q.position.y += i * .05; return q })],
    puff: () => [base(), ...side(), ...two(s => [...Array(26)].map((_, i) => { const y = 1 - i / 13, a = i * 2.4, q = Math.sqrt(Math.max(0, 1 - y * y)); return e(.095, s * .39 + Math.sin(a) * q * .2, .52 + y * .2, -.12 + Math.cos(a) * q * .2, 1, 1, 1) }).concat(e(.22, s * .39, .52, -.12, 1, 1, 1), rot(tor(.14, .035, 0xe5534b, s * .31, .37, -.1), PI / 2, s * .6, 0)))],
    curl: () => [cap(.62, .5), ...[...Array(60)].map((_, i) => { const y = 1 - i / 60 * .98, a = i * 2.4, q = Math.sqrt(1 - y * y), z = Math.cos(a) * q; return y < .55 && z > .25 ? null : e(.092 + (i % 3) * .012, Math.sin(a) * q * .51, y * .51 + .02, z * .48 - .03, 1, 1, 1) }).filter(Boolean)],
    perm: () => [cap(.62, .56), ...[...Array(72)].map((_, i) => { const y = 1 - i / 72 * 1.28, a = i * 2.4, q = Math.sqrt(1 - y * y), z = Math.cos(a) * q; return y < .62 && z > .2 ? null : e(.118 + (i % 3) * .014, Math.sin(a) * q * .54, y * .53 + .02, z * .51 - .05, 1, 1, 1) }).filter(Boolean)],
    bald: () => [...[...Array(17)].map((_, i) => { const a = 1.28 + i / 16 * (PI * 2 - 2.56); return e(.1 + (i % 2) * .014, Math.sin(a) * .485, .03 + (i % 3) * .03, Math.cos(a) * .47, 1, 1.35, 1) })]
  }[st]();
}
const EXTRA = {
  glass: f => [...two(s => tor(.115, .016, 0x33405a, s * .185, .02, .48)), mesh(rbox(.14, .022, .02, .005), mat(0x33405a, .5), 0, .03, .5), ...two(s => { const q = mesh(rbox(.018, .022, .42, .005), mat(0x33405a, .5), s * .41, .04, .29); q.rotation.y = -s * .5; return q })],
  bow: () => [at(G(...two(s => el(.1, 0xe5304a, s * .1, 0, 0, 1.2, .8, .5)), el(.05, 0xe5304a, 0, 0, .04)), 0, .56, .16)],
  band: f => [rot(tor(.545, .04, f.w === 'dress' ? 0xe5534b : 0xffd23f, 0, .02, .04, PI), -.12, 0, 0)],
  stache: f => two(s => { const q = el(.09, f.h, s * .075, -.13, .47, 1.3, .55, .5); q.rotation.z = -s * .25; return q }),
  chef: () => [mesh(cyl(.42, .4, .26, 28), mat(0xffffff, .8), 0, .5, -.06), ...[0, 1, 2, 3, 4, 5].map(i => el(.23, 0xffffff, Math.sin(i * 1.047) * .25, .72, Math.cos(i * 1.047) * .25 - .06)), el(.28, 0xffffff, 0, .82, -.06)],
  cap: f => [(() => { const m = mesh(new THREE.SphereGeometry(.56, 30, 16, 0, PI * 2, 0, PI * .5), mat(f.c, .7), 0, .16, -.03); m.scale.y = .86; return m })(), (() => { const m = mesh(cyl(.36, .36, .04, 28), mat(dk(f.c), .7), 0, .2, .42); m.scale.z = .75; m.rotation.x = .16; return m })(), at(star(.09, 0xffffff, .02), 0, .4, .5)]
};
function faceH(f) {
  const brow = f.st === 'bald' ? 0xb8b8be : dk(f.h, f.st === 'perm' ? .75 : .9), kid = f.k < .95, lash = 'dress over'.includes(f.w) || ['bob', 'pony', 'perm', 'twin', 'puff', 'bun'].includes(f.st), iris = f.h === BR ? 0x7a4a26 : 0x4a2c1c, E = kid ? 1.1 : 1;
  const g = [el(.5, f.s, 0, 0, 0, 1, 1, .94), ...(f.st === 'bob' ? [] : two(s => [el(.1, f.s, s * .5, -.02, 0, .6, 1.1, .8), el(.055, dk(f.s, .84), s * .535, -.02, .035, .5, 1.1, .7)])), el(.05, dk(f.s, .95), 0, -.065, .478, 1.05, .85, .85), ...two(s => el(.02, dk(f.s, .95), s * .038, -.08, .474))];
  g.push(...two(s => { const x = s * .185, ry = s * .36, eye = G(el(.082 * E, 0xffffff, 0, 0, 0, .95, 1.18, .38, .25), el(.06 * E, iris, -s * .006, -.004, .017, 1, 1.18, .42, .2), el(.037 * E, 0x14100f, -s * .006, -.004, .036, 1, 1.2, .3, .15), el(.02 * E, 0xffffff, .02, .032, .044, 1, 1, .5, .1), el(.01, 0xffffff, -.02, -.03, .045, 1, 1, .5, .1));
    const lid = tor(.083 * E, lash ? .013 : .009, 0x2a1c18, 0, .004, .014, PI * .86); lid.rotation.z = PI * .07; lid.scale.y = 1.2; eye.add(lid); if (lash) [0, 1].forEach(k => { const q = mesh(new THREE.ConeGeometry(.01, .05, 6), mat(0x2a1c18, .8), s * (.078 + k * .004) * E, .05 - k * .032, .02); q.rotation.z = -s * (.95 + k * .3); eye.add(q) });
    eye.position.set(x, .015, .43); eye.rotation.set(-.03, ry, 0);
    const b = mesh(new THREE.CapsuleGeometry(f.st === 'bald' ? .02 : lash ? .012 : .017, .1, 4, 10), mat(brow, .9), s * .195, .165, .437); b.rotation.set(-.28, s * .38, PI / 2 + s * .1); return [eye, b, el(.075, new THREE.Color(f.s).lerp(new THREE.Color(0xf0706a), .42).getHex(), s * .3, -.13, .372, 1.05, .62, .3)] }));
  /* 웃는 입: 어두운 안쪽·윗니·혀 */
  const sh = new THREE.Shape(); sh.moveTo(-.085, 0); sh.quadraticCurveTo(0, -.022, .085, 0); sh.quadraticCurveTo(.066, -.098, 0, -.1); sh.quadraticCurveTo(-.066, -.098, -.085, 0); const mo = G(mesh(new THREE.ExtrudeGeometry(sh, { depth: .01, bevelEnabled: false, curveSegments: 14 }), mat(0x7a2a2a, .6)), el(.04, 0xf08a88, 0, -.078, .008, 1.1, .5, .3), mesh(rbox(.1, .022, .012, .005), mat(0xffffff, .4), 0, -.024, .009)); mo.position.set(0, -.165, .452); mo.rotation.x = .3; mo.scale.setScalar(1.12); g.push(mo); return g;
}
export function human(i) {
  const f = FOLK[i % FOLK.length], X = f.x || [], g = new THREE.Group(), body = new THREE.Group(), c = f.c, m = f.p ? CLOTH[f.p](c) : mat(c, .8), d = mat(dk(c), .8), sk = mat(f.s, .8), dress = f.w === 'dress', kid = f.k < .95, pants = mat(f.b || 0x3a4a6a, .8), shoe = kid ? 0xffffff : 0x4a3428; g.add(body);
  const limb = (r, h, M, ...e) => G(pack(G(mesh(new THREE.CapsuleGeometry(r, h, 6, 16), M, 0, -h / 2, 0), ...e)));
  const legs = [-1, 1].map(s => at(limb(.125, .42, dress ? sk : pants, el(.16, shoe, 0, -.57, .07, .92, .6, 1.45, .6), (() => { const q = mesh(new THREE.CylinderGeometry(.152, .152, .05, 24), mat(kid ? f.c : 0x2a1c16, .8), 0, -.645, .075); q.scale.z = 1.5; return q })(), ...[0, 1].map(k => rot(mesh(new THREE.CapsuleGeometry(.011, .09, 4, 8), mat(kid ? f.c : 0xd8c8b4, .8), 0, -.5 - k * .024, .13 + k * .055), 0, 0, PI / 2)), ...(dress ? [mesh(cyl(.135, .135, .16, 18), mat(0xffffff, .8), 0, -.44, 0)] : [])), s * .19, .7, 0));
  const half = f.w === 'tee' || f.w === 'over' || dress, arms = [-1, 1].map(s => at(limb(.1, .46, half ? sk : m, el(.105, f.s, 0, -.57, 0, 1, 1.05, .85), (() => { const q = mesh(new THREE.CapsuleGeometry(.032, .07, 4, 10), sk, -s * .075, -.56, .055); q.rotation.set(-.5, 0, -s * .5); return q })(), ...[-1, 0, 1].map(k => mesh(new THREE.CapsuleGeometry(.03, .045, 4, 10), sk, 0, -.665 + Math.abs(k) * .01, k * .055)), ...(half ? [mesh(new THREE.CapsuleGeometry(.128, .1, 6, 16), f.w === 'over' ? mat(f.b === 0x8a5bc9 ? 0xc9a8ee : 0x8fc4e8, .8) : m, 0, -.08, 0)] : [mesh(cyl(.115, .115, .06, 18), d, 0, -.45, 0)])), s * .42, 1.4, 0));
  const top = f.w === 'over' ? CLOTH.stripe(f.b === 0x8a5bc9 ? 0xc9a8ee : 0x8fc4e8) : m, torso = dress ? lathe([[0, .56], [.54, .58], [.47, .8], [.35, 1.08], [.33, 1.38], [.22, 1.54], [0, 1.58]], m) : lathe([[0, .62], [.35, .64], [.385, .8], [.37, 1.15], [.34, 1.42], [.21, 1.55], [0, 1.58]], top);
  const F = y => .385 - Math.max(0, y - .85) * .07, bt = (L, col) => L.map(y => el(.028, col, 0, y, F(y) + .005)), hip = () => { const q = lathe([[0, .55], [.3, .56], [.37, .66], [.395, .84], [0, .85]], pants); return q };
  const trim = { dress: () => [rot(tor(.525, .03, 0xffffff, 0, .61, 0), PI / 2), rot(tor(.335, .035, dk(c), 0, 1.08, 0), PI / 2), ...two(s => { const q = el(.12, 0xffffff, s * .1, 1.5, .2, 1, .4, .8); q.rotation.z = -s * .35; return q })],
    tee: () => [hip(), at(star(.13, 0xffffff, .02), 0, 1.16, .385), rot(tor(.2, .035, 0xffffff, 0, 1.55, 0), PI / 2)],
    over: () => [hip(), mesh(rbox(.42, .36, .07, .04), pants, 0, 1.03, .35), ...two(s => { const q = mesh(rbox(.085, .42, .04, .02), pants, s * .17, 1.33, .33); q.rotation.x = -.24; return q }), ...two(s => el(.035, 0xffd23f, s * .17, 1.16, .4)), mesh(rbox(.2, .13, .03, .02), mat(dk(f.b || c), .8), 0, 1, .39)],
    shirt: () => [hip(), rot(tor(.385, .028, 0x4a3020, 0, .83, 0), PI / 2), mesh(rbox(.1, .07, .03, .01), mat(0xe0b84a, .35, .4), 0, .83, .405), ...(X.includes('chef') ? [] : [rot(mesh(rbox(.13, .14, .02, .02), d, .17, 1.2, .325), -.08, .45, 0)]), ...bt([.95, 1.1, 1.25, 1.4], X.includes('chef') ? 0x3a4a6a : 0xffffff), ...two(s => { const q = mesh(rbox(.2, .1, .05, .02), X.includes('chef') ? mat(0xe5534b, .8) : mat(0xffffff, .8), s * .1, 1.5, .23); q.rotation.set(-.5, 0, -s * .5); return q })],
    hood: () => [hip(), rot(tor(.25, .085, c, 0, 1.52, -.05), PI / 2 - .2), mesh(rbox(.38, .2, .05, .05), d, 0, .97, .36), ...two(s => mesh(cyl(.014, .014, .2, 8), mat(0xffffff, .8), s * .08, 1.36, .34))],
    vest: () => [hip(), rot(mesh(rbox(.16, .5, .05, .015), mat(0xfff4e0, .85), 0, 1.24, .35), -.1), ...bt([.92], 0xf2d9a0), rot(tor(.2, .05, 0xfff4e0, 0, 1.54, 0), PI / 2)] }[f.w]();
  const head = G(pack(G(...faceH(f), ...hair(f.st, f.h), ...X.flatMap(x => EXTRA[x](f))))); head.scale.setScalar(kid ? 1.16 : 1.04); head.position.y = kid ? 2.04 : 2.02;
  body.add(...legs, ...arms, pack(G(torso, ...trim, mesh(cyl(.13, .15, .2, 18), sk, 0, 1.58, 0))), head); arms.forEach((a, j) => a.rotation.z = (j ? 1 : -1) * .2);
  const bag = G(mesh(rbox(.46, .5, .26, .03), mat(0xd9a566, .9), 0, -.36, 0), tor(.12, .02, 0x8a5a2a, 0, -.1, 0), at(star(.1, c, .02), 0, -.36, .13)); bag.position.set(0, -.6, .08); bag.visible = false; arms[1].add(bag);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.56, 28), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .16, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.y = .02; g.add(sh);
  g.userData = { body, legs, arms, head, bag, nm: f.nm }; g.traverse(q => { if (q.isMesh && q !== sh) q.castShadow = true });
  const o = new THREE.Group(); g.scale.setScalar(f.k); o.add(g); o.userData = g.userData; return o; /* 게임이 크기를 바꿔도 키 차이가 남도록 한 겹 더 감쌈 */
}
