/* 말 그림(속담·관용어·사자성어) 공통 — 사자성어 두루마리(scenes.js)·한자 서당(things.js)의 모형을 다시 씀.
   장면 하나 = 이름: s => {…}. s(모형, x, y, z, 크기, 돌림)로 놓음. 바닥 y=0, 앞 +z. 화면에는 저절로 맞춰짐(fit). 글자를 그림에 쓰지 말 것 */
import * as THREE from 'three';
export { THREE };
export * from '../../seodang3d/things.js';
import { M, T, G, at, R, S, two, N, el, bx, cy, cn, to, tb, lt, flat, one, make, WD, DW, GOLD, SILV } from '../../seodang3d/things.js';
export { pine, tree, rockM, flower, fence, bench } from '../../escape3d/outdoor_parts.js';
import { quad, hen, chick, fishM } from '../../escape3d/animal_parts.js';
import { whaleM } from '../../escape3d/aqua_parts.js';
export { quad, hen, chick, fishM, whaleM };
export { sackM } from '../../escape3d/sea_parts.js';
export { flameM, celM, shipM } from '../../escape3d/history_parts.js';
export { tiger, bird, crane, snake, dragon } from '../../saja3d/scenes.js';
import { person as beast, good } from '../../shop3d/goods.js';
import { person, FOLK, HAN, JOB } from '../../shop3d/human.js';
export { good, beast, JOB };
export const PI = Math.PI, { sin, cos, abs } = Math;
/* 사람: P(번호, {a:[왼팔 벌림, 앞], b:[오른팔], l:[왼다리, 오른다리], h:[머리 앞뒤, 옆]}) — H()는 한복 */
const pose = (p, o = {}) => { const u = p.userData, A = [o.a || [.42, 0], o.b || o.a || [.42, 0]]; u.arms.forEach((m, j) => m.rotation.set(A[j][1] || 0, 0, (j ? 1 : -1) * A[j][0])); if (o.ns) p.traverse(q => { if (q.isMesh && q.material.type === 'MeshBasicMaterial') q.visible = false }); (o.l || []).forEach((v, j) => u.legs[j].rotation.x = v); if (o.h) u.head.rotation.set(o.h[0], o.h[1] || 0, o.h[2] || 0); return p };
export const P = (i, o) => pose(person(typeof i === 'object' ? i : FOLK[i], 1), o), H = (i, o) => pose(person(HAN[i], 1), o);
/* 바닥에 앉기(다리를 앞으로) · 눕기 */
export const sit = p => { p.userData.legs.forEach((l, j) => l.rotation.set(-1.42, (j ? 1 : -1) * .12, 0)); return at(G(p), 0, 0, 0), G(at(p, 0, -.42, 0)) };
export const lie = p => { const g = G(R(p, 0, 0, PI / 2)); p.position.set(.9, .32, 0); return g };
export const bub = (k = 1, c = 0xffffff, d = -1) => S(one(G(R(cy(.72, .72, .16, c, 0, 0, 0, 48), PI / 2), bx(.01, .01, .01, c), R(cn(.17, .5, c, d * .42, -.72, 0, 16), PI, 0, d * -.5))), k * 1.12, k, k);
export const heart = (r = .4, c = 0xe5484a) => { const s = r; return flat([[0, -s], [-s * 1.5, 0, -s * 1.15, s * 1.2, 0, s * .45], [s * 1.15, s * 1.2, s * 1.5, 0, 0, -s]], r * .5, c) };
export const puff = (k = 1, c = 0xffffff) => S(one(G(...[[0, .12, 0, .55], [-.55, 0, .04, .38], [.58, .02, .04, .42], [-.98, -.08, 0, .24], [1.02, -.06, 0, .26]].map(([x, y, z, r]) => el(r, c, x, y, z)))), k);
export const dash = (n, w = .9, c = 0xffffff, g = .34) => one(G(...N(n, i => bx(w * (1 - (i % 2) * .4), .07, .07, c, 0, i * g, 0, .035))));
export const mouse = (k = 1, c = 0x9aa0ac) => S(one(G(el(.34, c, 0, .3, 0, .95, .9, 1.35), el(.24, c, 0, .42, .5, .95, .9, 1.1), ...two(s => G(S(el(.17, c, s * .2, .68, .4), 1, 1, .35), S(el(.11, 0xf4b0bc, s * .2, .68, .45), 1, 1, .3), el(.032, 0x15181a, s * .1, .48, .73), el(.07, 0xf4b0bc, s * .15, .05, .3, 1, .5, 1.5))), el(.045, 0xf08a9a, 0, .4, .78), tb([[0, .25, -.4], [.1, .2, -.8], [.4, .3, -1.05], [.35, .55, -1.25]], .035, 0xf4b0bc))), k);
export const shrimp = (k = 1) => S(one(G(...N(8, i => { const a = -.5 + i * .36; return el(.3 - i * .024, [0xf5825a, 0xfa9a74][i % 2], cos(a) * .62, sin(a) * .62 + .62, 0, 1, 1, .85) }), cn(.17, .4, 0xf5825a, -.62, .32, 0, 5), ...two(s => G(el(.055, 0x15181a, .72, .42, s * .22), tb([[.7, .25, s * .1], [1.2, .35, s * .3], [1.5, .8, s * .4]], .02, 0xe5603a))), ...N(5, i => R(cy(.02, .02, .3, 0xe5603a, .35 - i * .16, .1 + abs(i - 2) * .05, 0), 0, 0, .3)))), k);
export const monkey = (k = 1, c = 0x8a5530, f = 0xf0cda4) => { const g = G(el(.42, c, 0, .75, 0, .95, 1.15, .85), el(.3, f, 0, .72, .16, .95, 1.15, .75), el(.42, c, 0, 1.52, 0, 1.05, .95, .95), ...two(s => G(el(.16, c, s * .46, 1.52, 0, .6, 1, 1), el(.11, f, s * .5, 1.52, .04, .5, 1, 1), el(.2, f, s * .13, 1.6, .28, 1, 1.05, .6), el(.045, 0x15181a, s * .14, 1.62, .4))), el(.27, f, 0, 1.4, .27, 1.15, .8, .7), el(.035, 0x4a2a18, 0, 1.45, .47), tb([[0, .5, -.3], [.2, .3, -.7], [.6, .5, -.9], [.6, .95, -.85]], .06, c)); g.userData.limbs = [[-1, 1], [1, 1], [-1, 0], [1, 0]].map(([s, u]) => { const m = one(G(cy(.09, .08, .75, c, 0, -.36, 0), el(.12, f, 0, -.76, .03))); at(m, s * (u ? .36 : .2), u ? 1.12 : .42, 0); g.add(m); return m }); return S(g, k) };
export const barn = () => one(G(...two(s => bx(.16, 1.7, .16, DW(), s * 1.35, .85, .8)), ...two(s => bx(.16, 1.7, .16, DW(), s * 1.35, .85, -.8)), bx(2.7, 1.5, .1, 0xc8925a, 0, .8, -.8), ...two(s => bx(.1, 1.2, 1.6, 0xb8824a, s * 1.35, .62, 0)), ...two(s => R(bx(3.3, .16, 1.35, 0xe0b45a, 0, 2.05, s * .52, .08), s * .62)), ...N(9, i => R(cy(.03, .03, 1.3, 0xc8983a, -1.5 + i * .37, 2.13, .55, 6), PI / 2 + .62 - PI / 2 + 1.57 - .0)), bx(1.7, .22, .4, WD(), 0, .3, -.4)));
export const bowl = (k = 1, c = 0x5f86a8, f = 0xfff6de) => S(one(G(lt([[.001, 0], [.6, 0], [.64, .12], [1.28, .75], [1.42, 1.2], [1.34, 1.2], [1.2, .8], [.001, .3]], c), S(el(1.3, f, 0, 1.08, 0), 1, .16, 1), to(1.38, .045, 0xffffff, 0, 1.2, 0).rotateX(PI / 2))), k);
export const spoon = (k = 1) => S(one(G(el(.32, SILV(), 0, 0, 0, .85, .25, 1.2), R(cy(.045, .06, 1.6, SILV(), 0, .1, -1.1), PI / 2 - .12))), k);
export const steam = (n = 3) => one(G(...N(n, i => tb([[(i - 1) * .45, 0, 0], [(i - 1) * .45 + .16, .35, 0], [(i - 1) * .45 - .12, .7, 0], [(i - 1) * .45 + .1, 1.1, 0]], .05, T(0xffffff, .85, .2)))));
export const plate = (r = .8, c = 0xf6f2ea) => one(G(lt([[.001, 0], [r * .6, 0], [r, .12], [r * 1.02, .16], [r * .6, .06], [.001, .05]], c)));
export const tteok = c => one(G(el(.26, c, 0, .16, 0, 1.15, .62, 1.15), S(to(.17, .018, 0xffffff, 0, .3, 0).rotateX(PI / 2), 1)));
export const shoe = (k = 1, c = 0xe5534b) => S(one(G(el(.5, c, 0, .42, .35, .95, .72, 1.55), el(.44, c, 0, .62, -.35, .95, 1.05, .95), bx(1.02, .2, 2, 0xffffff, 0, .12, .1, .1), S(el(.33, 0x7a2a26, 0, 1, -.38), 1, .2, 1), ...N(4, i => bx(.5, .06, .09, 0xffffff, 0, .84 - i * .035, .02 + i * .22, .03)))), k);
export const pebble = (n, r, w, c = [0xb8b2a6, 0xa49c90, 0xccc6ba]) => one(G(...N(n, i => el(r * (.7 + (i * .37 % 1) * .6), c[i % 3], ((i * .618) % 1 - .5) * w, r * .5, ((i * .271) % 1 - .5) * w * .5, 1.2, .75, 1))));
export const mount = (h = 3, c = 0x7fae7a, t = 0xffffff) => one(G(cn(h * .85, h, c, 0, h / 2, 0, 7), cn(h * .5, h * .62, 0x93bf8a, h * .55, h * .31, .3, 7), cn(h * .24, h * .28, t, 0, h * .87, 0, 7)));
export const note = (c = 0x3b6fb8, k = 1) => S(one(G(el(.2, c, 0, 0, 0, 1.2, .9, .6), cy(.035, .035, .95, c, .2, .46, 0), R(bx(.4, .13, .06, c, .36, .86, 0), 0, 0, -.5))), k);
export const star = (r = .3, c = 0xffd05a) => flat(N(11, i => { const a = PI / 2 + i * PI / 5, q = i % 2 ? r * .46 : r; return [cos(a) * q, sin(a) * q] }), r * .4, c);
export const lock = (k = 1) => S(one(G(bx(1, .82, .36, GOLD(), 0, .41, 0, .12), to(.32, .085, SILV(), 0, .84, 0, PI), el(.1, 0x4a3410, 0, .48, .18, 1, 1, .4), bx(.08, .22, .06, 0x4a3410, 0, .34, .18))), k);
export const arrow = (l = 1.4, c = 0xe5534b) => one(G(cy(.075, .075, l, c, 0, l / 2, 0), cn(.2, .4, c, 0, l + .15, 0, 16)));
