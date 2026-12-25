/* 사람 손님 14명(2026-12-25 선생님 요청 '동물이 아니라 사람으로, 아니면 선택하도록').
   goods.js의 person(i)과 같은 틀(userData: body·legs·arms·head·bag·nm)이라 다른 3D 게임에서도 person 자리에 그대로 쓸 수 있음.
   짝수 번호 = 높은 목소리(tori: 아이·여자 어른), 홀수 번호 = 낮은 목소리(momo: 남자 어른) */
import * as THREE from 'three';
import { mat, mesh, rbox, cyl } from '../escape3d/core3d.js';
import { G, at, rot, lathe, star } from '../escape3d/kit.js';
import { pack } from '../escape3d/aqua_parts.js';
const PI = Math.PI, dk = (c, k = .74) => new THREE.Color(c).multiplyScalar(k).getHex(), two = f => [-1, 1].flatMap(f);
const el = (r, c, x, y, z, a = 1, b = 1, d = 1, h = .8) => { const m = mesh(new THREE.SphereGeometry(r, 26, 20), mat(c, h), x, y, z); m.scale.set(a, b, d); return m };
const tor = (R, r, c, x, y, z, arc = PI * 2, h = .7) => mesh(new THREE.TorusGeometry(R, r, 10, 30, arc), mat(c, h), x, y, z);
const S1 = 0xf7cfae, S2 = 0xefbd96, S3 = 0xd9a077, S4 = 0xa8714c, BK = 0x2a2220, BR = 0x4a3024, GR = 0xc9c9ce, WH = 0xeeeef0;
/* k 키(아이 .9 안팎, 어른 1.1) · s 살빛 · h 머리 색 · st 머리 모양 · c 옷 색 · w 옷(dress·tee·over·shirt·hood·vest) · b 바지 색 · x 덧붙임 */
export const FOLK = [
  { nm: '아이', k: .92, s: S1, h: BK, st: 'twin', c: 0xf27a9a, w: 'dress', x: ['bow'] },
  { nm: '아저씨', k: 1.1, s: S2, h: BK, st: 'short', c: 0x3b8fe0, w: 'shirt', b: 0x3a4a6a, x: ['glass'] },
  { nm: '아주머니', k: 1.06, s: S1, h: BR, st: 'bob', c: 0xf2c230, w: 'shirt', b: 0x6a5a8a },
  { nm: '오빠', k: 1.02, s: S2, h: BR, st: 'spiky', c: 0x3da35d, w: 'hood', b: 0x3a4a6a },
  { nm: '할머니', k: .98, s: S1, h: GR, st: 'perm', c: 0xc25a6a, w: 'vest', b: 0x5a4a5a, x: ['glass'] },
  { nm: '할아버지', k: 1.02, s: S2, h: WH, st: 'bald', c: 0x4f8f8f, w: 'vest', b: 0x5a4a3a, x: ['stache'] },
  { nm: '아이', k: .88, s: S3, h: BK, st: 'bun', c: 0x8a5bc9, w: 'over', b: 0x8a5bc9 },
  { nm: '요리사 아저씨', k: 1.1, s: S1, h: BK, st: 'short', c: 0xf4f4f6, w: 'shirt', b: 0x3a3a46, x: ['chef'] },
  { nm: '아이', k: .9, s: S1, h: BR, st: 'bob', c: 0x5ab46a, w: 'over', b: 0x4a78b8, x: ['band'] },
  { nm: '운동하는 아저씨', k: 1.12, s: S4, h: BK, st: 'curl', c: 0xe5534b, w: 'tee', b: 0x2c3448 },
  { nm: '선생님', k: 1.07, s: S2, h: BK, st: 'pony', c: 0x4a78b8, w: 'shirt', b: 0x2c3448, x: ['glass'] },
  { nm: '집배원 아저씨', k: 1.09, s: S2, h: BK, st: 'under', c: 0xe8663d, w: 'shirt', b: 0x3a4a6a, x: ['cap'] },
  { nm: '언니', k: 1.02, s: S4, h: BK, st: 'puff', c: 0xf2b52a, w: 'dress', x: ['band'] },
  { nm: '삼촌', k: 1.1, s: S1, h: BR, st: 'part', c: 0x5a9ad8, w: 'hood', b: 0x7a6248 }
];
/* 머리통 반지름 .5, 앞은 +z */
function hair(st, c) {
  const M = mat(c, .85), cap = (a, th, k = 1.07) => { const m = mesh(new THREE.SphereGeometry(.5 * k, 32, 20, 0, PI * 2, 0, PI * th), M, 0, .02, -.02); m.rotation.x = -a; m.scale.set(1.01, 1.02, .98); return m };
  const e = (r, x, y, z, a, b, d, rz = 0) => { const q = el(r, c, x, y, z, a, b, d, .85); q.rotation.z = rz; return q };
  const base = () => cap(.62, .56), bang = () => [e(.2, -.2, .37, .29, 1.25, .62, .6, .35), e(.2, .02, .41, .3, 1.2, .6, .6, 0), e(.2, .23, .37, .28, 1.2, .62, .6, -.4)], side = () => two(s => e(.13, s * .47, .1, .06, .55, 1.5, 1));
  return {
    short: () => [base(), ...bang().slice(0, 2), e(.2, .22, .4, .3, 1.2, .7, .6, -.4), ...side()],
    under: () => [base(), ...side()], /* 모자 밑 */
    part: () => [base(), e(.24, .14, .42, .3, 1.5, .6, .7, -.3), e(.17, -.27, .37, .28, 1, .8, .7, .6), ...side()],
    spiky: () => [base(), ...side(), ...[-2, -1, 0, 1, 2].map(i => { const q = mesh(new THREE.ConeGeometry(.14, .4, 14), M, i * .16, .56 - Math.abs(i) * .06, .14); q.rotation.set(.55, 0, -i * .3); return q }), ...bang()],
    bob: () => [cap(.62, .6, 1.1), ...bang(), ...two(s => e(.2, s * .44, -.14, -.02, .7, 1.7, 1.25)), e(.4, 0, -.15, -.24, 1.12, .95, .75)],
    twin: () => [base(), ...bang(), ...side(), ...two(s => [e(.17, s * .62, .1, -.08, .9, 1, .9), e(.15, s * .72, -.16, -.08, .85, 1.7, .85, s * .15)])],
    pony: () => [base(), e(.24, .14, .42, .3, 1.5, .58, .7, -.3), e(.17, -.27, .37, .28, 1, .8, .7, .6), ...side(), e(.15, 0, .3, -.54, 1, 1, 1), e(.17, 0, -.06, -.64, .9, 2, .8)],
    bun: () => [base(), ...bang(), ...side(), e(.23, 0, .62, -.12, 1, .95, 1)],
    puff: () => [base(), ...side(), ...two(s => e(.27, s * .38, .5, -.12, 1, 1, 1))],
    curl: () => [cap(.62, .5), ...[...Array(34)].map((_, i) => { const y = 1 - i / 34 * .95, a = i * 2.4, q = Math.sqrt(1 - y * y), z = Math.cos(a) * q; return y < .55 && z > .25 ? null : e(.12, Math.sin(a) * q * .5, y * .5 + .02, z * .47 - .03, 1, 1, 1) }).filter(Boolean)],
    perm: () => [cap(.62, .56), ...[...Array(44)].map((_, i) => { const y = 1 - i / 44 * 1.25, a = i * 2.4, q = Math.sqrt(1 - y * y), z = Math.cos(a) * q; return y < .62 && z > .2 ? null : e(.155, Math.sin(a) * q * .53, y * .52 + .02, z * .5 - .05, 1, 1, 1) }).filter(Boolean)],
    bald: () => [...two(s => [e(.17, s * .45, .02, -.1, .6, 1.2, 1.3), e(.17, s * .3, .02, -.38, 1.2, 1.1, .8)]), e(.18, 0, .02, -.45, 1.2, 1.1, .6)]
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
function faceH(f, old) {
  const n = f.st === 'bald' || f.st === 'perm', brow = f.st === 'bald' ? 0xb8b8be : dk(f.h, f.st === 'perm' ? .75 : .9), g = [el(.5, f.s, 0, 0, 0, 1, 1, .94), ...two(s => el(.1, f.s, s * .5, -.02, 0, .6, 1.1, .8)), el(.055, dk(f.s, .92), 0, -.06, .475, 1, .85, .8)];
  g.push(...two(s => [el(.062, 0x1c1a22, s * .185, .02, .435, .9, 1.2, .55, .3), el(.02, 0xffffff, s * .185 + .02, .055, .467, 1, 1, .6, .3), (() => { const q = mesh(rbox(.14, .026, .03, .01), mat(brow, .9), s * .19, .165, .432); q.rotation.set(-.3, s * .38, s * .1); return q })(), el(.08, 0xf08a80, s * .3, -.13, .375, 1, .6, .35)]));
  const m = tor(.085, .017, 0x9a3a34, 0, -.17, .455, PI); m.rotation.set(.25, 0, PI); g.push(m);
  return g;
}
export function human(i) {
  const f = FOLK[i % FOLK.length], X = f.x || [], g = new THREE.Group(), body = new THREE.Group(), c = f.c, m = mat(c, .8), d = mat(dk(c), .8), sk = mat(f.s, .8), dress = f.w === 'dress', kid = f.k < .95, pants = mat(f.b || 0x3a4a6a, .8), shoe = kid ? 0xffffff : 0x4a3428; g.add(body);
  const limb = (r, h, M, ...e) => G(pack(G(mesh(new THREE.CapsuleGeometry(r, h, 6, 16), M, 0, -h / 2, 0), ...e)));
  const legs = [-1, 1].map(s => at(limb(.125, .42, dress ? sk : pants, el(.16, shoe, 0, -.57, .07, .92, .6, 1.45, .6), ...(dress ? [mesh(cyl(.135, .135, .16, 18), mat(0xffffff, .8), 0, -.44, 0)] : [])), s * .19, .7, 0));
  const half = f.w === 'tee' || f.w === 'over' || dress, arms = [-1, 1].map(s => at(limb(.1, .46, half ? sk : m, el(.115, f.s, 0, -.57, 0), ...(half ? [mesh(new THREE.CapsuleGeometry(.128, .1, 6, 16), f.w === 'over' ? mat(0xfff4d8, .8) : m, 0, -.08, 0)] : [mesh(cyl(.115, .115, .06, 18), d, 0, -.45, 0)])), s * .42, 1.4, 0));
  const top = f.w === 'over' ? mat(0xfff4d8, .8) : m, torso = dress ? lathe([[0, .56], [.54, .58], [.47, .8], [.35, 1.08], [.33, 1.38], [.22, 1.54], [0, 1.58]], m) : lathe([[0, .62], [.35, .64], [.385, .8], [.37, 1.15], [.34, 1.42], [.21, 1.55], [0, 1.58]], top);
  const F = y => .385 - Math.max(0, y - .85) * .07, bt = (L, col) => L.map(y => el(.028, col, 0, y, F(y) + .005)), hip = () => { const q = lathe([[0, .55], [.3, .56], [.37, .66], [.395, .84], [0, .85]], pants); return q };
  const trim = { dress: () => [rot(tor(.525, .03, 0xffffff, 0, .61, 0), PI / 2), rot(tor(.335, .035, dk(c), 0, 1.08, 0), PI / 2), ...two(s => { const q = el(.12, 0xffffff, s * .1, 1.5, .2, 1, .4, .8); q.rotation.z = -s * .35; return q })],
    tee: () => [hip(), at(star(.13, 0xffffff, .02), 0, 1.16, .385), rot(tor(.2, .035, 0xffffff, 0, 1.55, 0), PI / 2)],
    over: () => [hip(), mesh(rbox(.42, .36, .07, .04), pants, 0, 1.03, .35), ...two(s => { const q = mesh(rbox(.085, .42, .04, .02), pants, s * .17, 1.33, .33); q.rotation.x = -.24; return q }), ...two(s => el(.035, 0xffd23f, s * .17, 1.16, .4)), mesh(rbox(.2, .13, .03, .02), mat(dk(f.b || c), .8), 0, 1, .39)],
    shirt: () => [hip(), ...bt([.95, 1.1, 1.25, 1.4], X.includes('chef') ? 0x3a4a6a : 0xffffff), ...two(s => { const q = mesh(rbox(.2, .1, .05, .02), X.includes('chef') ? mat(0xe5534b, .8) : mat(0xffffff, .8), s * .1, 1.5, .23); q.rotation.set(-.5, 0, -s * .5); return q })],
    hood: () => [hip(), rot(tor(.25, .085, c, 0, 1.52, -.05), PI / 2 - .2), mesh(rbox(.38, .2, .05, .05), d, 0, .97, .36), ...two(s => mesh(cyl(.014, .014, .2, 8), mat(0xffffff, .8), s * .08, 1.36, .34))],
    vest: () => [hip(), rot(mesh(rbox(.16, .5, .05, .015), mat(0xfff4e0, .85), 0, 1.24, .35), -.1), ...bt([.92], 0xf2d9a0), rot(tor(.2, .05, 0xfff4e0, 0, 1.54, 0), PI / 2)] }[f.w]();
  const head = G(pack(G(...faceH(f), ...hair(f.st, f.h), ...X.flatMap(x => EXTRA[x](f))))); head.scale.setScalar(kid ? 1.16 : 1.04); head.position.y = kid ? 2.04 : 2.02;
  body.add(...legs, ...arms, pack(G(torso, ...trim, mesh(cyl(.13, .15, .2, 18), sk, 0, 1.58, 0))), head); arms.forEach((a, j) => a.rotation.z = (j ? 1 : -1) * .2);
  const bag = G(mesh(rbox(.46, .5, .26, .03), mat(0xd9a566, .9), 0, -.36, 0), tor(.12, .02, 0x8a5a2a, 0, -.1, 0), at(star(.1, c, .02), 0, -.36, .13)); bag.position.set(0, -.6, .08); bag.visible = false; arms[1].add(bag);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.56, 28), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .16, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.y = .02; g.add(sh);
  g.userData = { body, legs, arms, head, bag, nm: f.nm }; g.traverse(q => { if (q.isMesh && q !== sh) q.castShadow = true });
  const o = new THREE.Group(); g.scale.setScalar(f.k); o.add(g); o.userData = g.userData; return o; /* 게임이 크기를 바꿔도 키 차이가 남도록 한 겹 더 감쌈 */
}
