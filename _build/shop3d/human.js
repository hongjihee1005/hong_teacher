/* 사람 손님 14명(2026-12-25 선생님 요청 '동물이 아니라 사람으로, 아니면 선택하도록').
   동글동글한 장난감 인형: 큰 머리, 짧은 몸, 점 같은 눈, 작은 미소. 코·입술·이·눈썹·속눈썹·머리 가닥·주름·손가락은 '징그럽다'고 하셔서 넣지 않음.
   goods.js의 person(i)과 같은 틀(userData: body·legs·arms·head·bag·nm)이라 다른 3D 게임에서도 person 자리에 그대로 쓸 수 있음.
   짝수 번호 = 높은 목소리(tori: 아이·여자 어른), 홀수 번호 = 낮은 목소리(momo: 남자 어른) */
import * as THREE from 'three';
import { mat, mesh, rbox, cyl, canTex } from '../escape3d/core3d.js';
import { G, at, rot, star } from '../escape3d/kit.js';
import { pack } from '../escape3d/aqua_parts.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), dk = (c, k = .8) => new THREE.Color(c).multiplyScalar(k).getHex(), two = f => [-1, 1].flatMap(f), sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) };
const el = (r, c, x, y, z, a = 1, b = 1, d = 1, h = .85) => { const m = mesh(new THREE.SphereGeometry(r, 32, 24), c.isMaterial ? c : mat(c, h), x, y, z); m.scale.set(a, b, d); return m };
const tor = (R, r, c, x, y, z, arc = PI * 2) => mesh(new THREE.TorusGeometry(R, r, 12, 40, arc), mat(c, .8), x, y, z), tube = (P, r, c, n = 24) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), n, r, 10), mat(c, .8));
const S1 = 0xffdcc0, S2 = 0xf8cba6, S3 = 0xe3b088, S4 = 0xb98058, BK = 0x3d322f, BR = 0x7a5238, GR = 0xd6d6da, WH = 0xf2f2f4;
/* k 키 · s 살빛 · h 머리 색 · st 머리 모양 · c 옷 색 · w 옷(dress·tee·over·shirt·hood·vest) · p 무늬 · b 바지 색 · x 덧붙임 */
export const FOLK = [
  { nm: '아이', k: .92, s: S1, h: BK, st: 'twin', c: 0xf27a9a, w: 'dress', p: 'dots', x: ['bow'] },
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
  { nm: '언니', k: 1.02, s: S4, h: BK, st: 'puff', c: 0xf2b52a, w: 'dress', p: 'dots', x: ['band'] },
  { nm: '삼촌', k: 1.1, s: S1, h: BR, st: 'part', c: 0x5a9ad8, w: 'hood', b: 0x7a6248 }
];
const TX = {}, css = c => '#' + new THREE.Color(c).getHexString(), tex = (k, w, h, fn, u, v) => TX[k] || (TX[k] = (() => { const t = canTex(w, h, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(u, v); return new THREE.MeshStandardMaterial({ map: t, roughness: .85 }) })());
const dots = c => tex('d' + c, 256, 256, (x, w) => { x.fillStyle = css(c); x.fillRect(0, 0, w, w); x.fillStyle = 'rgba(255,255,255,.85)'; [[64, 64], [192, 192]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 27, 15, 0, 0, 7); x.fill() }) }, 7, 3);
const stripe = c => tex('s' + c, 32, 256, (x, w, h) => { x.fillStyle = css(c); x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.85)'; x.fillRect(0, 128, w, 90) }, 1, 5);
const soft = (c, h = .85) => { const m = mat(c, h); m.emissive = new THREE.Color(c).multiplyScalar(.16); m.emissiveIntensity = 1; return m }; /* 살빛은 스스로 조금 밝아 그늘이 칙칙하지 않음 */
/* 매끈한 닫힌 면: fn(u, v) → [x, y, z] */
function skin(nu, nv, fn, M) {
  const P = [], T = [], I = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { P.push(...fn(i / nu, j / nv)); T.push(i / nu, j / nv) }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1; I.push(a, b, c, b, c + 1, c) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals();
  const n = g.attributes.normal, v = V(0, 0, 0); for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu; v.set(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z) } return mesh(g, M);
}
/* 머리통: 반지름 .5, 옆으로 살짝 넓은 공. 앞은 +z */
const HX = 1.06, HY = .93, HZ = .97, face = (x, y, l = 0) => V(x, y, HZ * Math.sqrt(.25 - (x / HX) ** 2 - (y / HY) ** 2) + l);
/* 머리카락: 머리를 감싸는 매끈한 한 겹. edge(a) = 옆 각도 a에서 머리카락이 끝나는 곳(정수리에서 내려온 각도) */
const shell = (edge, M, puff = 0, fl = 0) => skin(96, 34, (u, v) => { const a = (.5 - u) * 2 * PI, e = edge(a), k = Math.min(1, v / .86), t = .002 + e * k - (v > .86 ? .02 * (v - .86) / .14 : 0), b = puff * Math.sin(a * 4) * Math.cos(t * 5.2) * sst(.1, .7, t), R = v > .86 ? (.545 + b + fl * sst(1.5, 2.3, e)) - .1 * ((v - .86) / .14) ** 1.5 : .548 + b + fl * sst(1.5, 2.3, t), z = v > .72 && v <= .86 ? .012 * Math.sin((v - .72) / .14 * PI) : 0; return [Math.sin(a) * Math.sin(t) * (R + z) * HX, Math.cos(t) * (R + z) * HY, Math.cos(a) * Math.sin(t) * (R + z) * HZ] }, M);
function hair(st, c) {
  const M = mat(c, .75), b = (r, x, y, z, a = 1, d = 1, e = 1) => el(r, M, x, y, z, a, d, e), line = (f, s = 1.52, k = 2.12) => a => { const q = Math.abs(a); return f(a) * (1 - sst(.72, 1.15, q)) + (s + (k - s) * sst(1.6, 2.4, q)) * sst(.72, 1.15, q) };
  const bang = line(a => 1.2 - .05 * a * a, 1.5), swoop = line(a => 1.09 - .15 * Math.sin(a * 1.5)), up = line(a => 1.04 - .04 * a * a, 1.45);
  return {
    short: () => [shell(bang, M)], under: () => [shell(up, M)], part: () => [shell(swoop, M)],
    spiky: () => [shell(bang, M), ...[-1, 0, 1].map(i => { const q = b(.1, i * .11, .53 - Math.abs(i) * .03, .04, .72, 1.35, .72); q.rotation.z = -i * .5; return q })],
    bob: () => [shell(line(() => 1.2, 2.28, 2.28), M, 0, .035)],
    twin: () => [shell(bang, M), ...two(s => [el(.07, 0xf0566a, s * .58, .05, -.06), (() => { const q = b(.17, s * .7, -.08, -.06, .82, 1.25, .82); q.rotation.z = s * .3; return q })()])],
    pony: () => [shell(swoop, M), el(.075, 0x5a8fe0, 0, .22, -.55), (() => { const q = b(.18, 0, .04, -.68, .85, 1.35, .8); q.rotation.x = .25; return q })()],
    bun: () => [shell(bang, M), rot(tor(.13, .04, 0xffc545, 0, .49, -.06), PI / 2), b(.19, 0, .6, -.06, 1, .9, 1)],
    puff: () => [shell(up, M), ...two(s => b(.23, s * .42, .46, -.08))],
    curl: () => [shell(up, M, .022), b(.2, 0, .42, .12, 1.5, .8, 1.2), ...two(s => b(.17, s * .27, .37, .1))],
    perm: () => [shell(up, M, .022), b(.2, 0, .44, .1, 1.4, .8, 1.2), ...two(s => [b(.18, s * .28, .38, .08), b(.17, s * .47, .16, .02), b(.16, s * .53, -.07, -.04)])],
    bald: () => two(s => [b(.15, s * .5, .04, -.06, .62, 1, 1), b(.13, s * .47, -.02, -.22, .7, .95, 1)])
  }[st]();
}
const EXTRA = {
  glass: () => [...two(s => { const p = face(s * .19, -.05, .045), q = tor(.1, .011, 0x5a6478, p.x, p.y, p.z); q.rotation.y = s * .3; return q }), tube([V(-.09, -.04, .53), V(0, -.025, .545), V(.09, -.04, .53)], .01, 0x5a6478)],
  bow: () => [...two(s => el(.1, 0xf0566a, s * .1, .53, .13, 1.15, .8, .55)), el(.05, 0xf0566a, 0, .53, .17)],
  band: f => [(() => { const q = tor(.56, .032, f.w === 'dress' ? 0xf0566a : 0xffd05a, 0, 0, .06, PI); q.scale.set(HX, HY * 1.02, 1); return q })()],
  stache: f => two(s => { const p = face(s * .055, -.14, .008), q = el(.062, f.h, p.x, p.y, p.z, 1.2, .55, .5); q.rotation.z = -s * .22; return q }),
  chef: () => [mesh(cyl(.4, .38, .24, 36), mat(0xffffff, .85), 0, .5, 0), ...two(s => el(.25, 0xffffff, s * .2, .72, 0)), el(.3, 0xffffff, 0, .78, 0)],
  cap: f => [(() => { const q = mesh(new THREE.SphereGeometry(.565, 40, 20, 0, PI * 2, 0, PI * .5), mat(f.c, .8), 0, .1, 0); q.scale.set(HX, .86, HZ); return q })(), (() => { const q = el(.34, dk(f.c, .88), 0, .15, .42, 1, .1, .85); q.rotation.x = .12; return q })()]
};
/* 눈만 따로 묶음: 깜박일 때 위아래로 접힘 */
const eyesH = f => two(s => { const p = face(s * .19, -.05), W = f.k < .95 ? .049 : .044, e = G(el(1, 0x2e2522, 0, 0, 0, W, W * 1.3, .016, .35), el(W * .36, 0xffffff, W * .25, W * .5, .013, 1, 1, .4)); e.position.set(p.x, 0, p.z); e.rotation.set(.08, s * .38, 0); return e });
const faceH = f => { const pink = new THREE.Color(f.s).lerp(new THREE.Color(0xff7f7f), .42).getHex(); return [el(.5, soft(f.s), 0, 0, 0, HX, HY, HZ), ...(f.st === 'bob' ? [] : two(s => el(.075, soft(f.s), s * .525, -.06, 0, .6, 1, .8))), ...two(s => { const p = face(s * .315, -.155, -.004), q = el(.058, soft(pink), p.x, p.y, p.z, 1.15, .72, .16); q.rotation.set(.35, s * .75, 0); return q }), ...(f.st === 'bald' ? [] : [tube([-.05, -.027, 0, .027, .05].map(x => face(x, -.15 - .026 * (1 - (x / .05) ** 2), .002)), .0085, f.s === S4 ? 0x5a2a20 : 0xa04a42), ...two(s => { const p = face(s * .05, -.15, .002); return el(.0085, f.s === S4 ? 0x5a2a20 : 0xa04a42, p.x, p.y, p.z) })])] };
export function human(i) {
  const f = FOLK[i % FOLK.length], X = f.x || [], g = new THREE.Group(), body = new THREE.Group(), c = f.c, chef = X.includes('chef'), dress = f.w === 'dress', over = f.w === 'over', kid = f.k < .95, tee = f.b === 0x8a5bc9 ? 0xd6bcf4 : 0xa6d2f0, m = f.p === 'dots' ? dots(c) : over ? stripe(tee) : mat(c, .85), pants = f.b || 0x4a5a7a, sk = soft(f.s), half = f.w === 'tee' || over || dress; g.add(body);
  /* 몸통: 달걀처럼 매끈하게 */
  const sp = new THREE.SplineCurve((dress ? [[0, .42], [.4, .42], [.47, .46], [.42, .62], [.335, .9], [.27, 1.18], [.17, 1.36], [0, 1.4]] : [[0, .47], [.16, .475], [.27, .52], [.318, .62], [.325, .78], [.308, .96], [.262, 1.18], [.17, 1.36], [0, 1.4]]).map(q => new THREE.Vector2(...q))), Z = .92, tab = sp.getPoints(120), base = y => (tab.find((q, k) => k > 30 && q.y >= y) || tab[120]).x, rad = y => base(y) + (dress || over ? 0 : .016), on = (x, y, l = 0) => V(x, y, Z * Math.sqrt(Math.max(0, rad(y) ** 2 - x * x)) + l);
  const thin = y => dress ? Z : .45 + .47 * sst(.6, .8, y), wide = y => Z - .1 * (1 - sst(.56, .84, y)), lathe = (Y, R, M, zf = thin) => skin(56, Y.length - 1, (u, v) => { const k = Math.round(v * (Y.length - 1)), a = (.5 - u) * 2 * PI; return [Math.sin(a) * R[k], Y[k], Math.cos(a) * R[k] * zf(Y[k])] }, M), pm = mat(pants, .85), all = [...tab].reverse().filter((_, k) => k % 2 === 0);
  const torso = lathe(all.map(q => q.y), all.map(q => Math.max(0, q.x)), dress || over ? m : pm);
  /* 윗옷은 바지 위에 살짝 덮이고 끝이 둥글게 말림. 멜빵바지는 거꾸로 바지가 윗옷을 덮음 */
  const shirt = () => { const U = all.filter(q => q.y >= .7), H = U.at(-1), Y = [...U.map(q => q.y), .685, .672, .668, .676], R = [...U.map(q => Math.max(0, q.x + .016)), H.x + .018, H.x + .013, H.x + .004, H.x - .02]; return lathe(Y, R, m, wide) };
  const bibs = () => { const U = all.filter(q => q.y <= .78 && q.y >= .66), T = U[0], H = U.at(-1), Y = [.772, .784, .784, ...U.map(q => q.y), .645, .635, .64], R = [T.x - .02, T.x + .002, T.x + .012, ...U.map(q => q.x + .014), H.x + .012, H.x + .004, H.x - .02]; return lathe(Y, R, pm, wide) };
  const ring = (y, r, col) => { const q = rot(tor(rad(y), r, col, 0, y, 0), PI / 2); q.scale.y = Z; return q }, btn = (L, col, x = 0) => L.map(y => { const p = on(x, y, .002); return el(.026, col, p.x, p.y, p.z, 1, 1, .5) }), collar = col => two(s => { const p = on(s * .085, 1.225, .012), q = el(.085, col, p.x, p.y, p.z, 1, .5, .3); q.rotation.set(-.35, s * .3, -s * .42); return q });
  const low = () => over ? bibs() : shirt();
  const trim = {
    dress: () => [...collar(0xffffff), ring(.47, .02, 0xffffff)], tee: () => [low(), at(star(.1, 0xffffff, .02), 0, .97, on(0, .92, -.004).z)],
    over: () => [low(), (() => { const p = on(0, .84, .006), q = mesh(rbox(.36, .32, .08, .04), mat(pants, .85), 0, p.y, p.z); q.rotation.x = -.13; return q })(), ...two(s => tube([on(s * .14, .98, .012), on(s * .15, 1.12, .012), on(s * .14, 1.24, .008)], .03, pants)), ...two(s => { const p = on(s * .14, .97, .042); return el(.028, 0xffd05a, p.x, p.y, p.z, 1, 1, .5) })],
    shirt: () => [low(), ...collar(chef ? 0xf0566a : 0xffffff), ...(chef ? [...btn([.84, .97, 1.1], 0x5a6478, -.07), ...btn([.84, .97, 1.1], 0x5a6478, .07)] : btn([.84, .97, 1.1], 0xffffff))],
    hood: () => [low(), rot(tor(.2, .075, dk(c, .92), 0, 1.27, 0), PI / 2 - .12), ...two(s => tube([on(s * .07, 1.17, .012), on(s * .075, 1.02, .01)], .012, 0xffffff))],
    vest: () => [low(), ...collar(0xfff4e0), ...btn([.84, .97, 1.1], 0xfff4e0), ...two(s => { const p = on(s * .17, .8, .002), q = el(.062, dk(c, .88), p.x, p.y, p.z, 1, .8, .25); q.rotation.y = s * .5; return q })]
  }[f.w]();
  /* 짧은 팔다리와 동그란 손발 */
  const limb = (a, b, h, M) => { const q = skin(28, 18, (u, v) => { const t = v * PI, r = b + (a - b) * (1 - v), w = (.5 - u) * 2 * PI, y = v < .5 ? Math.cos(t) * a : -h + Math.cos(t) * b; return [Math.sin(w) * Math.sin(t) * (v < .5 ? a : b), y, Math.cos(w) * Math.sin(t) * (v < .5 ? a : b)] }, M); return q };
  const arms = [-1, 1].map(s => at(G(pack(G(half ? limb(.075, .07, .3, sk) : limb(.105, .1, .27, m), ...(half ? [limb(.112, .108, .1, over ? mat(tee, .85) : f.p ? mat(c, .85) : m)] : []), el(.092, sk, 0, -.37, 0)))), s * .285, 1.17, 0));
  /* 다리: 위는 엉덩이 너비와 같고 아래로 갈수록 살짝 가늘어져 한 줄로 이어짐. 두 바지통은 가운데 솔기 한 줄로 만남(사이로 몸통이 볼록 나오면 안 됨: thin) */
  const legs = [-1, 1].map(s => { const L = dress ? limb(.1, .09, .36, sk) : limb(.174, .122, .35, pm); if (!dress) { const q = L.geometry.attributes.position, pw = (v, r) => { const t = Math.min(1, Math.abs(v) / r); return Math.sign(v) * r * t ** .72 }; for (let k = 0; k < q.count; k++) { const y = q.getY(k), up = sst(-.36, .05, y), R = Math.max(1e-4, Math.hypot(q.getX(k), q.getZ(k))); q.setZ(k, (q.getZ(k) + (pw(q.getZ(k), R) - q.getZ(k)) * up) * (1.12 + .3 * up)) } L.geometry.computeVertexNormals() } return at(G(pack(G(L, el(.135, kid ? 0xffffff : dress ? 0xf0566a : 0x7a5a48, 0, -.485, .045, .95, .66, 1.28)))), s * (dress ? .15 : .146), .59, 0) });
  const eyes = G(pack(G(...eyesH(f)))), head = G(pack(G(...faceH(f), ...hair(f.st, f.h), ...X.flatMap(x => EXTRA[x](f)))), eyes), hs = kid ? 1.3 : 1.2; eyes.position.y = -.05; head.scale.setScalar(hs); head.position.y = 1.27 + hs * .43;
  body.add(...legs, ...arms, pack(G(torso, ...trim)), head); arms.forEach((a, j) => a.rotation.z = (j ? 1 : -1) * .42);
  const bag = G(mesh(rbox(.42, .46, .24, .05), mat(0xe8b878, .9), 0, -.32, 0), tor(.11, .02, 0xa8703a, 0, -.08, 0), at(star(.09, c, .02), 0, -.32, .12)); bag.position.set(0, -.36, .1); bag.rotation.z = -.42; bag.visible = false; arms[1].add(bag);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.52, 32), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .14, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.y = .02; g.add(sh);
  g.userData = { body, legs, arms, head, bag, eyes, nm: f.nm, ph: i * 1.7 }; g.traverse(q => { if (q.isMesh && q !== sh) q.castShadow = true });
  const o = new THREE.Group(); g.scale.setScalar(.7 + .4 * f.k); /* 아이도 계산대 위로 몸이 보이게 키 차이를 줄임 */ o.add(g); o.userData = g.userData; return o; /* 게임이 크기를 바꿔도 키 차이가 남도록 한 겹 더 감쌈 */
}
/* 3~4초마다 눈을 깜박임. 동물 손님에게는 아무 일도 하지 않음 */
export function blink(p, t) { const e = p && p.userData.eyes; if (!e) return; const k = (t + p.userData.ph) % 3.7; e.scale.y = k < .16 ? Math.max(.12, Math.abs(k - .08) / .08) : 1 }
