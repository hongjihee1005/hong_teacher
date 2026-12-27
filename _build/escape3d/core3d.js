/* 수학 방탈출 3D 공통 엔진 — Three.js. 문제·자물쇠·수첩은 escape.js가 그대로 맡고, 여기는 방·물건·캐릭터·카메라만 그림.
   모델: KayKit Dungeon Remastered · Adventurers (Kay Lousberg, CC0) */
import * as THREE from 'three'; import { HJRenderer } from '../mark3d/mark.mjs';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* 방마다 다른 것(rooms/<방>.js가 use()로 넣음): build() 방 만들기 · lit 처음부터 켜 둘 물건 · openShot 열릴 때 멀리서 볼 곳 · story(글) 이야기 때 볼 곳 */
let CFG = {}; export const use = c => { CFG = c };
const V3 = window.V3 = {}, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HEX = { 빨강: 0xe5534b, 노랑: 0xf2c230, 초록: 0x3da35d, 파랑: 0x3b6fd6, 보라: 0x8a5bc9, 분홍: 0xf48ab8 };
const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
let renderer, canvas, scene, camera, M = {}, chars = {}, box = null, mode = '', now = 0, last = 0, cur = 'a', getState = null;
const BZ = 15, CZ = 5; /* 뒤벽 자리, 방 한가운데 */
const rooms = {}, objs = {}, tweens = [], pools = [], glows = [], FACE = {};
const cam = { p: new THREE.Vector3(0, 5, 13), t: new THREE.Vector3(0, 2.6, -2), yaw: 0, y: 0, quad: 0, pitch: 0, focus: null, shake: 0 };

function tween(d, fn, cb, delay = 0) { if (RM) d = Math.min(d, .01); tweens.push({ s: performance.now() / 1000 + (RM ? 0 : delay), d, fn, cb }) }
function b64(s) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer }
const load = s => new GLTFLoader().parseAsync(b64(s), '');

/* ── 재료와 도형 ── */
const mats = {};
function mat(c, r = .75, m = 0, em = 0) { const k = [c, r, m, em].join(); return mats[k] || (mats[k] = new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, emissive: em ? c : 0, emissiveIntensity: em })) }
const GOLD = () => mat(0xe0a83a, .35, .55), WOOD = () => mat(0x8a4f33, .8), DWOOD = () => mat(0x5b3324, .85), STEEL = () => mat(0x8993a6, .4, .5);
function mesh(g, m, x = 0, y = 0, z = 0, sh = true) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = true; return o }
const rbox = (w, h, d, r = .06) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const cyl = (a, b, h, n = 24) => new THREE.CylinderGeometry(a, b, h, n);
function starShape(R, r) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q) } return s }
const starGeo = (R, d) => new THREE.ExtrudeGeometry(starShape(R, R * .48), { depth: d, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 });
/* 지금 쓰던 SVG 그림을 3D 물건 표면에 붙임 */
function artTex(name, w, h, p, k = 3, open = false, bg = null) {
  const c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const inner = window.ART.A[name](w, h, p || {}, open), d = document.getElementById('hjb-defs');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * k}" height="${h * k}" viewBox="0 0 ${w} ${h}">${d ? d.innerHTML : ''}${inner}</svg>`;
  const im = new Image(); im.onload = () => { const x = c.getContext('2d'), m = bg ? .05 : 0; if (bg) { x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height) } x.drawImage(im, c.width * m, c.height * m, c.width * (1 - 2 * m), c.height * (1 - 2 * m)); t.needsUpdate = true; t.userData.ok = 1 }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); return t;
}
function canTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }
function plane(w, h, t, x, y, z) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .85 })); m.position.set(x, y, z); m.receiveShadow = true; return m }
function framed(w, h, t) { const g = new THREE.Group(); g.add(mesh(rbox(w + .3, h + .3, .16, .05), DWOOD(), 0, 0, 0), mesh(rbox(w + .14, h + .14, .2, .03), GOLD(), 0, 0, 0), plane(w, h, t, 0, 0, .115)); return g }
function sign(t, w = 2) { const x = canTex(512, 128, (c, W, H) => { c.fillStyle = '#f3dfb4'; c.fillRect(0, 0, W, H); c.fillStyle = '#4a2a18'; c.font = '700 74px Jua, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; const mw = c.measureText(t).width; if (mw > W * .92) c.font = c.font.replace(/[\d.]+px/, q => parseFloat(q) * W * .92 / mw + 'px'); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, W / 2, H / 2 + 5) }); const g = new THREE.Group(); g.add(mesh(rbox(w + .16, w / 4 + .16, .14, .05), WOOD()), plane(w, w / 4, x, 0, 0, .08)); return g }
let glowT; function glow(c, s, o = .8) { glowT = glowT || canTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128) }); const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false })); p.scale.setScalar(s); return p }
function shaft(w, h, c, o) { const t = canTex(64, 128, (x) => { const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.12, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 128); x.globalCompositeOperation = 'destination-in'; const e = x.createLinearGradient(0, 0, 64, 0); e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(.5, '#000'); e.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = e; x.fillRect(0, 0, 64, 128) }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.raycast = () => {}; return m }

/* ── 방 만들기 ── */
function room(id, W) { const g = new THREE.Group(); g.visible = false; scene.add(g); return rooms[id] = { g, W, stat: [], torches: [], dyn: [] } }
function put(r, n, x, y, z, ry = 0, s = 1, dyn = false) {
  const src = M[n]; if (!src) throw Error('모델 없음: ' + n); const o = src.clone(true); o.position.set(x, y, z); o.rotation.y = ry; if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(s);
  o.traverse(q => { if (q.isMesh) { q.castShadow = !/floor/.test(n); q.receiveShadow = true } }); if (dyn) r.g.add(o); else r.stat.push(o); return o;
}
/* 움직이지 않는 장식은 한 덩어리로 합쳐 가볍게 */
function bake(r) {
  const by = new Map(); r.stat.forEach(o => { o.updateMatrixWorld(true); o.traverse(q => { if (!q.isMesh) return; const z = o.position.z, k = q.material.uuid + q.castShadow + (z < 2.5 ? 0 : z < 10.4 ? 1 : 2); if (!by.has(k)) by.set(k, { m: q.material, cs: q.castShadow, g: [] }); let g = q.geometry.clone().applyMatrix4(q.matrixWorld); for (const a in g.attributes) if (!/^(position|normal|uv)$/.test(a)) g.deleteAttribute(a); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); by.get(k).g.push(g) }) });
  by.forEach(v => { const m = new THREE.Mesh(mergeGeometries(v.g), v.m); m.castShadow = v.cs; m.receiveShadow = true; m.raycast = () => {}; r.g.add(m) }); r.stat = [];
}
function torch(r, x, y, z, ry = 0) { put(r, 'torch_mounted', x, y, z, ry); const fx = x + Math.sin(ry) * .4, fz = z + Math.cos(ry) * .4, g = glow(0xff9a3c, 2.3, .75); g.position.set(fx, y + .8, fz); r.g.add(g); glows.push(g); const f = new THREE.Mesh(new THREE.ConeGeometry(.13, .42, 8), new THREE.MeshBasicMaterial({ color: 0xffd27a })); f.position.set(fx, y + .78, fz); r.g.add(f); glows.push(f); r.torches.push([fx, y + 1, fz + .3]) }
/* 누를 수 있는 물건: g = 묶음, at = 카메라가 볼 곳, d = 가까이 갈 거리, st = 친구가 설 곳, anim(k) = 열림 0~1 */
function obj(r, id, g, at, d, st, anim, appear) { r.g.add(g); g.traverse(q => q.userData.oid = id); objs[id] = { id, r, g, at: new THREE.Vector3(...at), d, st, anim, appear, k: 0, vis: true }; anim && anim(0); return objs[id] }
function wallRow(r, y, list, x0) { list.forEach((n, i) => n && put(r, n, x0 + i * 4, y, -5)) }
function sides(r, W, y, n, n2) { [-1, 1].forEach(s => [-3, 1].forEach((z, i) => put(r, i ? n2 || n : n, s * W / 2, y, z, -s * Math.PI / 2))) }
/* 돌아봤을 때 보이는 옆벽 뒤쪽·뒤벽: 앞쪽 햇빛을 가리지 않게 그림자는 만들지 않음 */
function putN(...a) { const o = put(...a); o.traverse(q => { if (q.isMesh) q.castShadow = false }); return o }
function rear(r, W, y, side, back) { [-1, 1].forEach((s, k) => [5, 9, 13].forEach((z, i) => putN(r, side[(i + k) % side.length], s * W / 2, y, z, -s * Math.PI / 2))); back.forEach((n, i) => n && putN(r, n, (back.length - 1) * 2 - i * 4, y, BZ, Math.PI)) }
function floor(r, W, n) { for (let x = -W / 2 + 2; x < W / 2 + 4; x += 4) for (let z = -5; z < 12; z += 4) put(r, n, x - 0, 0, z + 1) }
function doorway(r, x, s, signT, inner) {
  const g = new THREE.Group(), w = put(r, 'wall_doorway', 0, 0, 0, 0, s, true); g.add(w); g.position.set(x, 0, -5); let door; w.traverse(q => { if (/door$/.test(q.name) && q !== w && q.name !== 'M_wall_doorway' && q.name !== 'wall_doorway') door = q });
  const H = Array.isArray(s) ? s[1] : s, back = new THREE.Mesh(new THREE.PlaneGeometry(3 * H, 3.6 * H), new THREE.MeshBasicMaterial({ color: inner })); back.position.set(0, 1.7 * H, -.9); g.add(back);
  const sg = sign(signT, 1.6); sg.position.set(0, 3.42 * H, .62 * (Array.isArray(s) ? s[2] : 1)); g.add(sg); return { g, door, back };
}

/* ── 돌아봤을 때 보이는 뒤쪽 배경(꾸밈, 단서 없음) ── */
function add(r, x, y, z, ry, ...m) { const g = new THREE.Group(); g.add(...m); g.position.set(x, y, z); g.rotation.y = ry; r.stat.push(g); return g }
const STONE = () => mat(0x6e6c76, .95), CLOTH = () => mat(0x9c2a38, .95), INK = () => mat(0x120d16, 1);
function ceiling(r, W, c) { const t = canTex(512, 512, x => { for (let i = 0; i < 16; i++) { x.fillStyle = ['#8a6a58', '#7a5c4c', '#94735f', '#806252'][i * 7 % 4]; x.fillRect(i * 32, 0, 32, 512); x.fillStyle = '#3a2a24'; x.fillRect(i * 32, 0, 3, 512); x.fillRect(i * 32, i * 197 % 512, 32, 3) } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); const m = new THREE.Mesh(new THREE.PlaneGeometry(W, 21), new THREE.MeshBasicMaterial({ map: t, color: c })); m.rotation.x = Math.PI / 2; m.position.set(0, 8.12, 5); m.raycast = () => {}; r.g.add(m); for (let z = -3; z < 15; z += 4) add(r, 0, 7.92, z, 0, mesh(rbox(W, .4, .5, .05), DWOOD(), 0, 0, 0, false)); [-1, 1].forEach(s => add(r, s * W / 4, 7.8, 5, 0, mesh(rbox(.4, .35, 20, .05), DWOOD(), 0, 0, 0, false))) }
function flame(r, x, y, z, s = 1) { const f = new THREE.Mesh(new THREE.ConeGeometry(.13 * s, .42 * s, 8), new THREE.MeshBasicMaterial({ color: s > 1 ? 0xffa23c : 0xffd27a })); f.position.set(x, y, z); r.g.add(f); glows.push(f) }
function chandelier(r, x, y, z) { const m = [mesh(new THREE.TorusGeometry(1.15, .07, 8, 40), GOLD()), mesh(cyl(.03, .03, 8 - y, 8), STEEL(), 0, (8 - y) / 2, 0), mesh(new THREE.SphereGeometry(.17, 16, 12), GOLD())]; m[0].rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, X = Math.cos(a) * 1.15, Z = Math.sin(a) * 1.15; m.push(mesh(cyl(.06, .06, .3, 10), mat(0xfff3d6, .8), X, .2, Z)); flame(r, x + X, y + .48, z + Z, .55); if (i < 4) { const b = mesh(cyl(.03, .03, 2.3, 8), GOLD()); b.rotation.set(0, 0, Math.PI / 2); const q = new THREE.Group(); q.rotation.y = a; q.add(b); m.push(q) } } add(r, x, y, z, 0, ...m); const g = glow(0xffb45a, 5, .5); g.position.set(x, y + .4, z); r.g.add(g) }
function hearth(r, x, z, ry) {
  const S = STONE(), m = [mesh(rbox(.75, 2.2, 1.1, .08), S, -1.35, 1.1, .3), mesh(rbox(.75, 2.2, 1.1, .08), S, 1.35, 1.1, .3), mesh(rbox(3.6, .65, 1.2, .08), S, 0, 2.4, .3), mesh(rbox(3.95, .2, 1.45, .05), WOOD(), 0, 2.82, .35), mesh(rbox(2.2, 2.2, .1, .02), INK(), 0, 1.1, -.1), mesh(rbox(3.6, .16, 1.9, .05), S, 0, .12, .8)];
  [[-.3, .3], [.32, .34], [0, .52]].forEach(([a, y], i) => { const l = mesh(cyl(.13, .13, 1.3, 10), DWOOD(), a, y, .5); l.rotation.set(.2 * (i - 1), .25 * (i - 1), Math.PI / 2); m.push(l) }); add(r, x, 0, z, ry, ...m); putN(r, 'wall', x, 2.9, z, ry, [.62, 1.3, 1.1]);
  const c = Math.cos(ry), s = Math.sin(ry), W = (a, d) => [x + a * c + d * s, z - a * s + d * c]; [[-.42, 1.6], [0, 2.3], [.4, 1.8], [-.16, 1.4], [.2, 1.5]].forEach(([a, k], i) => { const [X, Z] = W(a, .5 + i % 2 * .12); flame(r, X, .5 + k * .2, Z, k) }); const [X, Z] = W(0, .75), g = glow(0xff8a35, 4.6, .8); g.position.set(X, 1, Z); r.g.add(g); glows.push(g); const [A, B] = W(0, 1.7); r.torches.push([A, 1.3, B]);
}
function bookcase(r, x, z, ry, sd = 0, C = [0x6d5b55, 0x57636b, 0x6f6650, 0x5c5570, 0x604848]) {
  const m = [mesh(rbox(3.6, 3.75, .1, .02), DWOOD(), 0, 1.88, -.3), mesh(rbox(.16, 3.75, .8, .03), WOOD(), -1.75, 1.88, 0), mesh(rbox(.16, 3.75, .8, .03), WOOD(), 1.75, 1.88, 0)];
  [.1, 1, 1.9, 2.8, 3.75].forEach(y => m.push(mesh(rbox(3.6, .12, .82, .03), WOOD(), 0, y, 0)));
  [.16, 1.06, 1.96, 2.86].forEach((y, q) => { let X = -1.62; for (let i = sd; X < 1.45; i++) { const w = .15 + (i * 7 + q * 3) % 5 * .03, h = .5 + (i * 5 + q * 2) % 4 * .07; if ((i * 3 + q) % 11) m.push(mesh(new THREE.BoxGeometry(w, h, .5), mat(C[(i * 2 + q) % C.length], .9), X + w / 2, y + h / 2, .05)); X += w + .015 } }); add(r, x, 0, z, ry, ...m);
}
function globe(r, x, z) { const t = canTex(256, 128, (c, W, H) => { c.fillStyle = '#5f8fb0'; c.fillRect(0, 0, W, H); c.fillStyle = '#c9b37a'; [[40, 40, 26, 18], [62, 80, 14, 24], [128, 44, 20, 16], [138, 78, 18, 26], [188, 46, 38, 20], [218, 92, 16, 10]].forEach(a => { c.beginPath(); c.ellipse(...a, 0, 0, 7); c.fill() }) }), b = new THREE.Mesh(new THREE.SphereGeometry(.62, 28, 20), new THREE.MeshStandardMaterial({ map: t, roughness: .6 })); b.position.set(x, 1.6, z); r.g.add(b); r.dyn.push(k => b.rotation.y = k * .15); const o = mesh(new THREE.TorusGeometry(.74, .045, 8, 40), GOLD(), 0, 1.6, 0); o.rotation.z = .4; add(r, x, 0, z, .3, o, mesh(cyl(.07, .1, .8), WOOD(), 0, .55, 0), mesh(cyl(.42, .5, .14), DWOOD(), 0, .12, 0)) }
function rugRect(r, x, z, w, d, c = 0x7c2230) { add(r, x, .08, z, 0, mesh(rbox(w, .05, d, .02), mat(0xb98332, 1), 0, 0, 0, false), mesh(rbox(w - .3, .06, d - .3, .02), mat(c, 1), 0, .006, 0, false)) }
function crown(r, W) { [-1, 1].forEach(s => [0, 4].forEach(y => { putN(r, 'pillar', s * (W / 2 - .05), y, BZ - .3); putN(r, 'pillar', s * (W / 2 - .05), y, 7) })) }

function shapeStar(c, x, y, q) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, s = i % 2 ? q * .45 : q; c.lineTo(x + Math.sin(a) * s, y - Math.cos(a) * s) } c.fill() }
/* ── 요즘 건물: 칠한 벽 + 나무 판벽, 창문, 여닫이문 ── */
function boards(cs, n = 8, line = 'rgba(0,0,0,.28)') { return canTex(512, 512, c => { const w = 512 / n; for (let i = 0; i < n; i++) { c.fillStyle = cs[i * 3 % cs.length]; c.fillRect(i * w, 0, w, 512); c.strokeStyle = 'rgba(0,0,0,.07)'; for (let k = 0; k < 5; k++) { c.beginPath(); const x = i * w + 5 + (k * 37 + i * 11) % (w - 10); c.moveTo(x, 0); c.bezierCurveTo(x + 4, 170, x - 4, 340, x, 512); c.stroke() } c.fillStyle = line; c.fillRect(i * w, 0, 2, 512); c.fillRect(i * w, (i * 197 + 60) % 512, w, 2.5) } }) }
function shell(r, W, H, o) {
  r.H = H; const D = BZ + 5, ft = boards(o.floor); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(W / 5, D / 5); const flat = (w, d, t, y, up, e) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), e || new THREE.MeshStandardMaterial({ map: t, roughness: .8 })); m.rotation.x = up ? -Math.PI / 2 : Math.PI / 2; m.position.set(0, y, CZ); m.receiveShadow = up; m.raycast = () => {}; r.g.add(m); return m }; flat(W, D, ft, .05, true);
  const ct = boards(o.ceil, 8); ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(W / 6, D / 6); flat(W, D, null, H, false, new THREE.MeshBasicMaterial({ map: ct, color: o.ceilC || 0xffffff }));
  const wt = L => { const t = canTex(Math.round(L * 64), Math.round(H * 64), (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, o.wall[0]); g.addColorStop(1, o.wall[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); if (o.deco) o.deco(c, w, h) }); return new THREE.MeshStandardMaterial({ map: t, roughness: .95 }) };
  [[W, 0, -5, 0], [W, 0, BZ, Math.PI], [D, -W / 2, CZ, Math.PI / 2], [D, W / 2, CZ, -Math.PI / 2]].forEach(([L, x, z, ry]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(L, H), wt(L)); m.position.set(x, H / 2, z); m.rotation.y = ry; m.receiveShadow = true; m.raycast = () => {}; r.g.add(m);
    if (o.wains) { const n = Math.round(L / 1.25), q = [mesh(rbox(L, 1.5, .08, .02), mat(o.wains, .85), 0, .75, .04, false), mesh(rbox(L, .14, .2, .04), mat(o.trim, .7), 0, 1.55, .08, false), mesh(rbox(L, .28, .16, .03), mat(o.trim, .7), 0, .14, .07, false)]; for (let i = 0; i < n; i++) q.push(mesh(rbox(L / n - .22, .95, .05, .02), mat(o.panel || o.wains, .8), -L / 2 + (i + .5) * L / n, .85, .09, false)); add(r, x, 0, z, ry, ...q) }
    add(r, x, 0, z, ry, mesh(rbox(L, .26, .22, .06), mat(o.trim, .7), 0, H - .12, .1, false)) });
}
const SKY = {}; function outdoors(k = 'day') { return SKY[k] = SKY[k] || canTex(512, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h), N = k === 'night'; g.addColorStop(0, N ? '#141a48' : '#8fd0f4'); g.addColorStop(1, N ? '#5a4f96' : '#e9f8ff'); c.fillStyle = g; c.fillRect(0, 0, w, h); if (N) { c.fillStyle = '#fff3c4'; for (let i = 0; i < 46; i++) { c.beginPath(); c.arc(i * 131 % w, i * 71 % (h * .7), 1 + i % 3, 0, 7); c.fill() } } else { c.fillStyle = 'rgba(255,255,255,.95)'; [[120, 120, 1], [380, 80, .8], [300, 210, .7]].forEach(([x, y, q]) => [[0, 0, 44], [44, 10, 34], [-42, 12, 32]].forEach(([a, b, u]) => { c.beginPath(); c.arc(x + a * q, y + b * q, u * q, 0, 7); c.fill() })) } [[N ? '#2c3a5c' : '#9fd08a', .74, 60], [N ? '#1e2b46' : '#5fae5c', .84, 46]].forEach(([f, y, a], j) => { c.fillStyle = f; for (let x = -20; x < w + 40; x += a) { c.beginPath(); c.arc(x + j * 25, h * y + (x * 7 % 23), a * .72, 0, 7); c.fill() } c.fillRect(0, h * y, w, h) }) }) }
/* 창문: ry = 벽이 보는 쪽 */
function win(r, x, y, z, ry, w, h, o = {}) { const g = new THREE.Group(), T = mat(o.c || 0xf6f1e6, .6), t = outdoors(o.sky).clone(); t.needsUpdate = true; t.repeat.set(Math.min(1, w / h), Math.min(1, h / w)); t.offset.set(o.off || 0, .06); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: o.dim || 0xffffff })); p.position.z = .05; p.raycast = () => {}; const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; G.add(p); r.g.add(G); [[0, h / 2, w + .24, .16], [0, -h / 2, w + .24, .16], [-w / 2, 0, .16, h], [w / 2, 0, .16, h]].forEach(([a, b, c, d]) => g.add(mesh(rbox(c, d, .22, .03), T, a, b, .08, false))); const n = o.n || Math.max(1, Math.round(w / 1.3)); for (let i = 1; i < n; i++) g.add(mesh(rbox(.08, h, .1, .02), T, -w / 2 + i * w / n, 0, .1, false)); g.add(mesh(rbox(w, .08, .1, .02), T, 0, h * .12, .1, false), mesh(rbox(w + .5, .12, .5, .04), T, 0, -h / 2 - .08, .2, false)); add(r, x, y, z, ry, ...g.children.slice()) }
/* 바깥 풍경: 둥근 하늘 + 바닥 + 먼 언덕(o.hills) */
function outside(r, o) {
  const N = o.sky === 'night', st = N ? ['#0d1238', '#2b2a6e', '#7d5aa6', '#e59a8c'] : ['#4aa3e4', '#8fd0f4', '#d3effb', '#fdf6e0'], t = canTex(1024, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h * .54); (o.cols || st).forEach((q, i, a) => g.addColorStop(i / (a.length - 1), q)); c.fillStyle = g; c.fillRect(0, 0, w, h); if (N) for (let i = 0; i < 320; i++) { c.globalAlpha = .35 + i % 5 * .15; c.fillStyle = i % 7 ? '#fff' : '#ffe9a8'; c.beginPath(); c.arc((i * 367 + 40) % w, (i * 149 % 230) + 4, .5 + i % 4 * .35, 0, 7); c.fill() } else for (let i = 0; i < 13; i++) { const x = 90 + i * 163 % (w - 180), y = 120 + i * 47 % 95, q = .5 + i % 3 * .25; c.fillStyle = 'rgba(255,255,255,.9)'; [[0, 0, 26], [26, 5, 20], [-25, 6, 19], [48, 11, 12], [-45, 12, 11]].forEach(([a, b, u]) => { c.beginPath(); c.ellipse(x + a * q, y + b * q, u * q, u * q * .72, 0, 0, 7); c.fill() }) } c.globalAlpha = 1 });
  const sk = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, toneMapped: N })); sk.position.set(0, 0, CZ); sk.rotation.y = -1; sk.raycast = () => {}; r.g.add(sk); r.H = o.H || 7.6;
  const gt = canTex(512, 512, (c, w) => { c.fillStyle = o.ground[0]; c.fillRect(0, 0, w, w); for (let i = 0; i < 260; i++) { c.globalAlpha = .5; c.fillStyle = o.ground[1 + i % (o.ground.length - 1)]; c.beginPath(); c.ellipse(i * 197 % w, i * 131 % w, 5 + i % 6 * 4, 3 + i % 4 * 2.5, i, 0, 7); c.fill() } }); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(16, 16); const gd = new THREE.Mesh(new THREE.CircleGeometry(58, 48), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 })); gd.rotation.x = -Math.PI / 2; gd.position.set(0, .02, CZ); gd.receiveShadow = true; gd.raycast = () => {}; r.g.add(gd);
  (o.hills || []).forEach(([a, d, R, h, c]) => { const m = mesh(new THREE.SphereGeometry(1, 28, 14, 0, 7, 0, Math.PI / 2), mat(c, 1), Math.sin(a) * d, -.2, CZ - Math.cos(a) * d, false); m.scale.set(R, h, R * .7); m.rotation.y = -a; m.raycast = () => {}; r.g.add(m) });
}
/* ── 여러 방이 함께 쓰는 작은 부품 ── */
const paper = (w, h, fn, k = 220) => plane(w, h, canTex(Math.round(w * k), Math.round(h * k), fn), 0, 0, 0);
function txt(c, t, x, y, s, f = '#3a2618') { c.fillStyle = f; c.font = `700 ${s}px Jua, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, x, y) }
const tag = (t, w, h, s = 48, bg = '#fffdf3', fg = '#3a2618') => paper(w, h, (c, a, b) => { c.fillStyle = bg; c.fillRect(0, 0, a, b); c.font = `700 ${s}px Jua, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`; s *= Math.min(1, a * .95 / Math.max(1, ...[].concat(t).map(q => c.measureText(q).width))); [].concat(t).forEach((q, i, L) => txt(c, q, a / 2, b * (i + .5) / L.length + 2, s, fg)) });
const beam = (a, b, R, m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), q = mesh(cyl(R, R, d.length(), 10), m); q.position.copy(A).addScaledVector(d, .5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return q };
const lidbox = (w, h, d, c, c2, th = .2) => { const g = new THREE.Group(), lid = new THREE.Group(); g.add(mesh(rbox(w, h, d, .06), c, 0, h / 2, 0), mesh(rbox(w - .16, .04, d - .16, .01), mat(0x1a0f14, 1), 0, h + .001, 0)); lid.position.set(0, h, -d / 2); lid.add(mesh(rbox(w + .08, th, d + .08, .06), c2, 0, th / 2, d / 2)); g.add(lid); return { g, lid } };
/* 자물쇠 판: 방마다 다른 모양 [가장자리 물결 수, 물결 깊이, 모서리(2 타원~9 네모), 판 색, 테두리 색, 숫자 칸 색, 둥근 칸 0|1, 폭, 높이] */
const LKP = { airport: [0, 0, 9, 0x1d5fa8, 0xffffff, 0xffffff, 0, .4, .2], aquarium: [9, .09, 2, 0xffb396, 0xe07a56, 0x0f5f8a, 1, .46, .27], bakery: [0, 0, 3, 0xf6dcae, 0xb8702c, 0x8a4a1c, 0, .42, .24], camp: [0, 0, 2.6, 0xd9a86a, 0x6d4422, 0x6d4422, 1, .44, .2], candy: [14, .06, 2, 0xffffff, 0xe5587d, 0xd13d68, 1, .46, .27], castle: [0, 0, 4, 0x77706c, 0x2f2a29, 0xf6ecd4, 0, .4, .27], circus: [20, .05, 2.4, 0xb3150f, 0xffd23e, 0xffe9a8, 0, .46, .26], detective: [0, 0, 9, 0x2b2b2e, 0x8b929b, 0xd5d8dc, 1, .43, .19], 'dino-high': [0, 0, 6, 0x12312f, 0x7da39c, 0xc8e6c0, 0, .44, .22], 'dino-low': [0, 0, 2, 0xfff3cf, 0x5fae4a, 0x2f7a33, 1, .47, .28], 'dino-mid': [7, .1, 3, 0xb98146, 0x6d3c14, 0xf6e2b8, 0, .45, .25], farm: [4, .06, 2.4, 0xfff6e2, 0x1f6f3a, 0xa8321d, 1, .45, .26], greenhouse: [8, .13, 2, 0xf4a6c0, 0x2f7a48, 0x2f7a48, 1, .48, .3], history: [2, .1, 5, 0x7a3b1a, 0xe0b23c, 0xfff3d0, 1, .42, .22], lab: [0, 0, 9, 0xffffff, 0x1e4f8a, 0x1e4f8a, 0, .45, .18], library: [0, 0, 7, 0xa5291c, 0xe0b23c, 0xfff3d2, 0, .4, .25], museum: [0, 0, 9, 0xfffefb, 0xb18a45, 0x5b2f86, 0, .43, .23], 'park-high': [0, 0, 2.6, 0x1d0f42, 0xff6fae, 0xffe27a, 1, .48, .2], 'park-low': [6, .09, 2, 0xfff0c4, 0xe0558c, 0xb03060, 1, .46, .27], 'park-mid': [0, 0, 9, 0x1b1230, 0xffd23e, 0xffd23e, 0, .42, .17], 'pirate-high': [8, .1, 2, 0xa5672f, 0x5c3517, 0xf6e6bd, 1, .46, .23], 'pirate-low': [4, .1, 2, 0xffffff, 0xe4573d, 0x1c4f7c, 1, .48, .27], 'pirate-mid': [0, 0, 3.4, 0xc79a3a, 0x4a2a0e, 0xfff3c9, 0, .44, .25], 'school-high': [5, .14, 2, 0x2c2f7a, 0xffe08a, 0xfff0b8, 1, .5, .29], 'school-low': [0, 0, 5, 0xfff7b8, 0xd8456b, 0x3a5f9a, 1, .43, .21], 'school-mid': [0, 0, 5, 0x10131f, 0xffe27a, 0xffe27a, 0, .45, .19], space: [6, .06, 5, 0x0a1838, 0x7fe3ef, 0x7fe3ef, 0, .43, .23], station: [0, 0, 9, 0x14181d, 0x7f8b99, 0xffd54a, 0, .41, .17], submarine: [12, .07, 2, 0xb98a3d, 0x5c3f10, 0xe9f6f3, 1, .46, .27], toy: [0, 0, 9, 0xffd23e, 0xc42f25, 0x9ed0ff, 0, .4, .24], zoo: [3, .12, 3, 0x8a4f22, 0x2c6a3a, 0xfff6df, 1, .45, .25] };
const lkPlate = (k, d) => { const [n, a, p] = LKQ, w = LKQ[7] * k, h = LKQ[8] * k, s = new THREE.Shape(); for (let i = 0; i <= 96; i++) { const t = i / 96 * Math.PI * 2, c = Math.cos(t), q = Math.sin(t), r = 1 + a * Math.cos(n * t - Math.PI / 2 * (n % 2)), x = Math.sign(c) * Math.abs(c) ** (2 / p) * w * r, y = Math.sign(q) * Math.abs(q) ** (2 / p) * h * r; i ? s.lineTo(x, y) : s.moveTo(x, y) } return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 1 }) };
const LKQ = typeof __LKID__ === 'undefined' ? Object.values(LKP)[0] : LKP[__LKID__]; if (!LKQ) throw Error('자물쇠 판 없음');
const keypad = () => { const g = new THREE.Group(); g.add(mesh(lkPlate(1.1, .06), mat(LKQ[4], .5), 0, 0, -.05), mesh(lkPlate(.96, .07), mat(LKQ[3], .6), 0, 0, -.035)); [-.17, 0, .17].forEach(x => { const c = LKQ[6] ? mesh(cyl(.075, .075, .06, 22), mat(LKQ[5], .8), x, 0, .045) : mesh(rbox(.13, .18, .06, .01), mat(LKQ[5], .8), x, 0, .045); if (LKQ[6]) c.rotation.x = Math.PI / 2; g.add(c) }); return g };
/* 구멍 있는 물건 문(직육면체 칸 + 열리는 문) */
const cabinet = (w, h, d, c, c2, o = {}) => { const g = new THREE.Group(), door = new THREE.Group(), M = mat(c, .55, o.met || 0), N = mat(c2, .5, o.met || 0); g.add(mesh(rbox(w, h, .1, .03), M, 0, h / 2, -d / 2), mesh(rbox(.1, h, d, .03), M, -w / 2 + .05, h / 2, 0), mesh(rbox(.1, h, d, .03), M, w / 2 - .05, h / 2, 0), mesh(rbox(w, .1, d, .03), M, 0, h - .05, 0), mesh(rbox(w, .12, d, .03), M, 0, .06, 0)); if (o.shelf) g.add(mesh(rbox(w - .1, .06, d - .1, .01), N, 0, o.shelf, 0)); door.position.set(-w / 2, 0, d / 2 + .04); door.add(mesh(rbox(w - .04, h - .08, .1, .03), N, w / 2, h / 2, 0)); g.add(door); return { g, door } };
/* 바위: 찌그러뜨린 공 */
function rock(R, c, sd = 1, y = .8) { const g = new THREE.IcosahedronGeometry(R, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), h = p.getY(i), n = 1 + .16 * Math.sin(x * 3.1 / R + sd) * Math.cos(z * 2.7 / R + sd * 2) + .1 * Math.sin(h * 4.3 / R + sd * 3); p.setXYZ(i, x * n, h * n * y, z * n) } g.computeVertexNormals(); const k = 'rk' + c, m = mats[k] || (mats[k] = new THREE.MeshStandardMaterial({ color: c, roughness: .95, flatShading: true })); const q = new THREE.Mesh(g, m); q.castShadow = q.receiveShadow = true; return q }
/* 야자나무: [나무, 열매 붙일 자리] */
function palm(H = 4.6, sd = 0, n = 9, gap = 0) { const g = new THREE.Group(), TK = mat(0xa9784a, .9), LF = [mat(0x3fa35c, .75), mat(0x56b765, .75)]; const cx = t => Math.sin(sd) * .9 * t * t, cz = t => Math.cos(sd) * .5 * t * t; g.add(tube([0, .3, .6, 1].map(t => [cx(t), H * t, cz(t)]), .17, TK, 24)); for (let i = 1; i < 11; i++) { const t = i / 11, q = mesh(new THREE.TorusGeometry(.18, .035, 6, 14), mat(0x8a5f38, .9), cx(t), H * t, cz(t)); q.rotation.x = Math.PI / 2; g.add(q) }
  const L = new THREE.PlaneGeometry(.95, 2.9, 4, 12), p = L.attributes.position; for (let i = 0; i < p.count; i++) { const t = Math.max(0, Math.min(1, (p.getY(i) + 1.45) / 2.9)), x = p.getX(i) / .475, w = Math.sin(Math.pow(t, .7) * Math.PI) * .52 + .02; p.setXYZ(i, x * w * (Math.abs(x) > .9 ? .8 + (Math.round(t * 12) % 2) * .35 : 1), .5 * t - 1.5 * t * t - Math.abs(x) * .16, t * 2.7) } L.computeVertexNormals(); LF.forEach(m => m.side = THREE.DoubleSide); for (let i = 0; i < n; i++) { const q = new THREE.Mesh(L, LF[i % 2]); q.position.set(cx(1), H, cz(1)); q.rotation.y = gap ? .72 + i * (Math.PI * 2 - 1.44) / (n - 1) : i * Math.PI * 2 / n + sd; q.scale.setScalar(.92 + i % 3 * .1); q.castShadow = true; g.add(q) } return { g, top: [cx(1), H, cz(1)] } }
/* 동굴: 울퉁불퉁한 바위벽 + 흙바닥 + 종유석 */
function cavern(r, W, H, o) { r.H = H; const D = BZ + 5, C = o.rock, big = (w, h, x, y, z, rx, ry, amp, c, hole) => { const nx = Math.round(w * 1.3), ny = Math.round(h * 1.3), g = new THREE.PlaneGeometry(w, h, nx, ny), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), e = Math.min(1, (w / 2 - Math.abs(a)) / 1.2) * .7 + .3; p.setZ(i, amp * e * (Math.sin(a * 1.7 + b * .6 + x) * .5 + Math.sin(a * .8 - b * 1.9 + z) * .5 + ((i * 7919) % 97) / 97 * .7 - .2)) } g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: 1, flatShading: true })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; m.raycast = () => {}; r.g.add(m) };
  const h2 = H + 1; big(W + 2, h2, 0, h2 / 2 - .2, -5.35, 0, 0, .5, C); big(W + 2, h2, 0, h2 / 2 - .2, BZ + .35, 0, Math.PI, .5, C); big(D + 2, h2, -W / 2 - .35, h2 / 2 - .2, CZ, 0, Math.PI / 2, .6, C); big(D + 2, h2, W / 2 + .35, h2 / 2 - .2, CZ, 0, -Math.PI / 2, .6, C); big(W + 2, D + 2, 0, H + .2, CZ, Math.PI / 2, 0, .8, o.top || C);
  const t = canTex(512, 512, (c, w) => { c.fillStyle = o.floor[0]; c.fillRect(0, 0, w, w); for (let i = 0; i < 420; i++) { c.globalAlpha = .45; c.fillStyle = o.floor[1 + i % (o.floor.length - 1)]; c.beginPath(); c.ellipse(i * 197 % w, i * 131 % w, 4 + i % 7 * 4, 3 + i % 4 * 3, i, 0, 7); c.fill() } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4); const f = new THREE.Mesh(new THREE.PlaneGeometry(W + 1, D + 1), new THREE.MeshStandardMaterial({ map: t, roughness: 1 })); f.rotation.x = -Math.PI / 2; f.position.set(0, .04, CZ); f.receiveShadow = true; f.raycast = () => {}; r.g.add(f);
  for (let i = 0; i < (o.stal || 26); i++) { const x = ((i * 61) % 100 / 100 - .5) * (W - 1), z = -4.4 + (i * 37 % 100) / 100 * (D - 1), L = .7 + i * 29 % 10 / 7; if (Math.abs(x) < 5 && z < 3 && L > 1) continue; const q = mesh(new THREE.ConeGeometry(.28 + i % 3 * .1, L, 7), mat(o.stalC || C, 1), x, H - L / 2 + .15, z); q.rotation.x = Math.PI; add(r, 0, 0, 0, 0, q) } }
/* 빛나는 수정 무리 */
function crystals(c, n = 5, k = 1, sd = 0) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const h = (.8 + (i * 5 + sd) % 4 * .35) * k, a = i * 2.4 + sd, q = mesh(new THREE.CylinderGeometry(.03 * k, .2 * k, h, 6), mat(c, .15, .1, .55), Math.sin(a) * .28 * k * (i ? 1 : 0), h * .42, Math.cos(a) * .28 * k * (i ? 1 : 0)); q.rotation.set(Math.cos(a) * .35 * (i ? 1 : 0), a, -Math.sin(a) * .35 * (i ? 1 : 0)); g.add(q) } return g }
/* 줄로 꿴 전구 */
const BULB = [0xffd76a, 0xff8aa8, 0x8ad8ff, 0xa6f09a];
function bulbs(r, a, b, n = 12, sag = .8, k = .09) { const q = []; for (let i = 0; i <= n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t, y = a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, m = new THREE.Mesh(new THREE.SphereGeometry(k, 10, 8), mat(BULB[i % 4], .5, 0, 1.2)); m.position.set(x, y, z); q.push(m) } add(r, 0, 0, 0, 0, ...q, tube(q.map(m => [m.position.x, m.position.y + k, m.position.z]), .018, mat(0x3a3048, .9))) }
function tube(ps, R, m, seg = 40, closed = false) { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps.map(p => new THREE.Vector3(...p)), closed), seg, R, 8, closed), m); t.castShadow = true; return t }
/* 줄무늬 차양: 너비 w, 깊이 d */
function awning(w, d, c1, c2, n = 8) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = mat(i % 2 ? c2 : c1, .8), x = -w / 2 + (i + .5) * w / n, a = mesh(rbox(w / n, .07, d, .01), m, x, 0, d / 2 - .06); a.rotation.x = .32; const e = mesh(cyl(w / n / 2, w / n / 2, .06, 16), m, x, -d * .32, d * .93); e.rotation.x = Math.PI / 2; const q = new THREE.Group(); q.add(a); g.add(q, e) } return g }
/* 풍선 */
function balloon(c, R = .42) { const m = mesh(new THREE.SphereGeometry(R, 24, 18), mat(c, .28, .05, .12)); m.scale.y = 1.18; const k = mesh(new THREE.ConeGeometry(R * .2, R * .3, 10), mat(c, .5), 0, -R * 1.25, 0); const g = new THREE.Group(); g.add(m, k); return g }
/* 봉제 인형 */
function plush(c, c2 = 0xffe9c8, k = 1, ear = 'bear') { const g = new THREE.Group(), M = mat(c, .95), W = mat(c2, .95), D = mat(0x2a1c18, .4), s = (R, m, x, y, z, a = 1, b = 1, d = 1) => { const q = mesh(new THREE.SphereGeometry(R, R > .25 ? 14 : 9, R > .25 ? 10 : 6), m, x, y, z); q.scale.set(a, b, d); g.add(q); return q }; s(.34, M, 0, .36, 0, 1, 1.05, .9); s(.22, W, 0, .36, .17, 1, 1.1, .7); s(.31, M, 0, .92, .02); s(.13, W, 0, .85, .27, 1.1, .85, .8); s(.05, D, 0, .9, .37); [-1, 1].forEach(e => { s(.04, D, e * .12, .99, .29); ear === 'bunny' ? s(.1, M, e * .13, 1.34, 0, .8, 2.4, .6) : s(.12, M, e * .23, 1.17, 0, 1, 1, .6); s(.12, M, e * .34, .5, .1, 1, 1.5, 1).rotation.z = e * .7; s(.14, M, e * .2, .1, .22, 1, .9, 1.4) }); g.scale.setScalar(k); return g }

function doorM(r, x, w, h, col, signT, inner, o = {}) {
  const g = new THREE.Group(), T = mat(o.trim || 0xf6f1e6, .6), D = mat(col, .6), D2 = mat(new THREE.Color(col).multiplyScalar(.8).getHex(), .6), door = new THREE.Group(); g.position.set(x, 0, o.z == null ? -5 : o.z); const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: inner })); back.position.set(0, h / 2, .21); g.add(back);
  [-1, 1].forEach(s => g.add(mesh(rbox(.26, h + .1, .6, .05), T, s * (w / 2 + .1), h / 2, .2))); g.add(mesh(rbox(w + .46, .28, .64, .05), T, 0, h + .1, .2)); door.position.set(-w / 2, 0, .34); g.add(door); door.add(mesh(rbox(w - .04, h - .04, .14, .03), D, w / 2, h / 2, 0)); [[.7, .34], [.3, .3]].forEach(([y, k], i) => door.add(mesh(rbox(w * .7, h * k, .18, .04), i || !o.glass ? D2 : mat(0xcfeaf5, .15, .1, .25), w / 2, h * y, 0))); door.add(mesh(new THREE.SphereGeometry(.11, 18, 12), GOLD(), w - .24, h * .47, .16), mesh(cyl(.13, .13, .04), GOLD(), w - .24, h * .47, .09)); door.children[door.children.length - 1].rotation.x = Math.PI / 2;
  if (signT) { const sg = sign(signT, 1.5); sg.position.set(0, h + .62, .2); g.add(sg) } return { g, door, back };
}
/* 매다는 전등 */
function pendant(r, x, y, z, H, c = 0xfff0c8, k = 1) { const s = mesh(new THREE.SphereGeometry(.42 * k, 24, 16), new THREE.MeshBasicMaterial({ color: c }), x, y, z, false); s.castShadow = false; r.g.add(s); add(r, x, y, z, 0, mesh(cyl(.025, .025, H - y, 6), STEEL(), 0, (H - y) / 2, 0, false), mesh(cyl(.16 * k, .3 * k, .22 * k), GOLD(), 0, .4 * k, 0, false)); const g = glow(c, 3.4 * k, .42); g.position.set(x, y, z); r.g.add(g) }
/* 쌓은 책 */
function pile(cs, sd = 0, w = 1) { return cs.map((c, i) => { const g = new THREE.Group(), W = w * (1 - (i * 3 + sd) % 4 * .06), a = [mesh(rbox(W, .2, .72 * w, .03), mat(c, .65)), mesh(rbox(W - .06, .13, .7 * w, .01), mat(0xfff6dc, .9), .05, 0, .02)]; g.add(...a); g.position.y = .1 + i * .205; g.rotation.y = ((i * 5 + sd) % 7 - 3) * .09; return g }) }

/* ── 캐릭터 ── */
class Char {
  constructor(g, scale) { this.root = new THREE.Group(); g.scene.scale.setScalar(scale); this.root.add(g.scene); this.mix = new THREE.AnimationMixer(g.scene); this.a = {}; g.animations.forEach(c => this.a[c.name] = this.mix.clipAction(c)); g.scene.traverse(q => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = true; q.frustumCulled = false; q.raycast = () => {} } if (q.name === 'head') this.head = q }); this.talk = 0; this.go = null; this.yaw = 0; this.play('Idle') }
  play(n, once, after) { const a = this.a[n]; if (!a) return; if (this.cur === a && !once) return; clearTimeout(this.to); a.reset(); if (once) { a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; this.to = setTimeout(() => this.play(after || 'Idle'), a.getClip().duration * 1000 - 180) } if (this.cur && this.cur !== a) a.crossFadeFrom(this.cur, .22); a.play(); this.cur = a }
  at(x, z, yaw = 0) { this.root.position.set(x, .05, z); this.yaw = yaw; this.root.rotation.y = yaw; this.go = null; this.play('Idle') }
  walk(x, z, look) { if (RM) return this.at(x, z, Math.atan2(look.x - x, look.z - z)); this.go = { x, z, look }; }
  up(dt, t) {
    this.mix.update(dt); const p = this.root.position, g = this.go;
    if (g) { const dx = g.x - p.x, dz = g.z - p.z, d = Math.hypot(dx, dz); if (d < .08) { this.go = null; this.yaw = Math.atan2(g.look.x - p.x, g.look.z - p.z); this.play('Idle') } else { const s = Math.min(d, dt * Math.max(3.4, d * 1.4)); p.x += dx / d * s; p.z += dz / d * s; this.yaw = Math.atan2(dx, dz); this.play('Walking_A'); if ((this.ft = (this.ft || 0) + dt) > .27) { this.ft = 0; window.SND3.foot(this === chars.momo) } } }
    let y = this.yaw - this.root.rotation.y; y = Math.atan2(Math.sin(y), Math.cos(y)); this.root.rotation.y += y * Math.min(1, dt * 9);
    if (this.head && this.talk) { this.head.rotation.x += Math.sin(t * 11) * .07; this.head.rotation.z += Math.sin(t * 5) * .06 }
  }
}
function portrait(c, clip, time, o, bg) {
  const s = new THREE.Scene(), k = new THREE.PerspectiveCamera(24, o.w / o.h, .1, 50); s.add(new THREE.HemisphereLight(0xffffff, 0x9a8070, 2.2)); const d = new THREE.DirectionalLight(0xfff0d8, 2.4); d.position.set(-3, 4, 5); s.add(d); s.add(c.root); Object.values(c.a).forEach(a => a.stop()); c.cur = null; const a = c.a[clip]; a.reset().play(); c.mix.setTime(time); c.root.rotation.y = o.yaw || 0; if (o.tilt && c.head) c.head.rotation.z += o.tilt; k.position.set(0, o.y, o.d); k.lookAt(0, o.y, 0);
  renderer.setPixelRatio(1); renderer.setSize(o.w, o.h, false); renderer.setClearColor(0, 0); renderer.render(s, k); const x = document.createElement('canvas'); x.width = o.w; x.height = o.h; const q = x.getContext('2d'); if (bg) { const g = q.createRadialGradient(o.w / 2, o.h * .4, 10, o.w / 2, o.h / 2, o.h * .7); g.addColorStop(0, '#7d5a3a'); g.addColorStop(1, '#2a1a14'); q.fillStyle = g; q.fillRect(0, 0, o.w, o.h) } q.drawImage(canvas, 0, 0); a.stop(); c.root.rotation.y = 0; return x;
}

/* ── 준비 ── */
V3.init = async function (A, prog) {
  canvas = document.createElement('canvas'); canvas.className = 'v3-cv'; canvas.setAttribute('aria-hidden', 'true');
  renderer = new HJRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' }); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(40, 1.6, .1, 140);
  prog(.15); const env = await load(A.env); env.scene.children.slice().forEach(c => { c.position.set(0, 0, 0); M[c.name.replace(/^M_/, '').replace(/_\d+$/, '')] = c }); 
  prog(.45); const [mg, kn, lo] = await Promise.all([load(A.Mage), load(A.Knight), A.Barbarian ? load(A.Barbarian) : null]); chars.tori = new Char(mg, .92); chars.momo = new Char(kn, .92); const lord = lo && new Char(lo, 1);
  prog(.7); await new Promise(r => setTimeout(r, 20));
  const fc = { tori: { y: 1.72, d: 5.2 }, momo: { y: 1.62, d: 4.4 } };
  for (const w of ['tori', 'momo']) for (const [m, clip, tm, tilt, yaw] of [['base', 'Idle', .2, 0, .3], ['wow', 'Idle', .8, .16, -.12], ['joy', 'Cheer', .55, -.1, .1]]) FACE[w + m] = portrait(chars[w], clip, tm, { w: 200, h: 200, ...fc[w], yaw, tilt }).toDataURL('image/png');
  if (lord) { const lt = new THREE.CanvasTexture(portrait(lord, 'Idle', .1, { w: 300, h: 380, y: 1.45, d: 5.4, yaw: .35 }, true)); lt.colorSpace = THREE.SRGBColorSpace; FACE.lordT = lt; V3.lord = lt.image.toDataURL('image/jpeg', .9) }
  prog(.8); CFG.build(); for (const k in objs) measure(objs[k]); prog(.95);
  scene.add(chars.tori.root, chars.momo.root); chars.tori.play('Idle'); chars.momo.play('Idle');
  V3.hemi = new THREE.HemisphereLight(0xffffff, 0, 1); V3.key = new THREE.DirectionalLight(0xffffff, 2); V3.key.position.set(-8.4, 18.2, 13); V3.key.target.position.set(0, 0, -1); V3.key.castShadow = true; V3.key.shadow.mapSize.set(2048, 2048); Object.assign(V3.key.shadow.camera, { left: -13, right: 17, top: 12, bottom: -15, near: 1, far: 46 }); V3.key.shadow.bias = -.0006; V3.key.shadow.normalBias = .03; scene.add(V3.hemi, V3.key, V3.key.target);
  for (let i = 0; i < 4; i++) { const p = new THREE.PointLight(0xff9a4a, 14, 10, 1.7); p.userData = { on: 1, b: 0 }; scene.add(p); pools.push(p) }
  const n = 150, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - .5) * 18; pos[i * 3 + 1] = Math.random() * 7; pos[i * 3 + 2] = CZ + (Math.random() - .5) * 19 } const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); glow(0, 1); V3.dust = new THREE.Points(dg, new THREE.PointsMaterial({ map: glowT, color: 0xffe2a8, size: .09, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); V3.dust.raycast = () => {}; scene.add(V3.dust);
  setRoom('a'); prog(1); requestAnimationFrame(loop);
};
V3.face = (w, m) => FACE[w + (m || 'base')] || FACE[w + 'base'];

/* 옆으로 긴 화면에서는 친구들이 아래로 잘리지 않게 조금 안쪽에 섬 */
/* 친구 둘이 서는 자리: 정면에서 물건(상자·안내판·문)을 가장 덜 가리는 두 곳을 재어 고름. 방의 home은 비겼을 때의 자리(2026-12-27) */
const CS = .84, tC = new THREE.PerspectiveCamera(), tV = new THREE.Vector3(), rect = b => { let a = 9, c = 9, d = -9, e = -9; for (let i = 0; i < 8; i++) { tV.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(tC); a = Math.min(a, tV.x); d = Math.max(d, tV.x); c = Math.min(c, tV.y); e = Math.max(e, tV.y) } return [a, c, d, e] };
function spots() {
  const r = rooms[cur], A = camera.aspect, k = A.toFixed(2); if (r.sp && r.spk === k) return r.sp;
  tC.aspect = A; tC.position.copy(V3.front.p); tC.lookAt(V3.front.t); tC.fov = Math.atan(V3.front.th) * 360 / Math.PI; tC.updateProjectionMatrix(); tC.updateMatrixWorld();
  const L = []; for (const i in objs) { const o = objs[i]; if (o.r !== r || o.f) continue; o.g.updateWorldMatrix(true, true); const b = rect(o.bx || (o.bx = new THREE.Box3().setFromObject(o.g))), q = (b[2] - b[0]) * (b[3] - b[1]); if (q > 0 && b[2] > -1 && b[0] < 1) L.push([b, q]) }
  const P = [], z0 = Math.max(...r.home.map(h => h[1])) - Math.max(0, Math.min(2.6, (A - 1.75) * 4.2)), bx = new THREE.Box3();
  for (const dz of [0, .7, 1.4]) for (let x = -6; x <= 7.6; x += .2) { const z = z0 + dz; bx.min.set(x - .78, 0, z - .4); bx.max.set(x + .78, 2.75, z + .4); const b = rect(bx); if (b[1] < -1.02 || b[0] < -.82 || b[2] > .82) continue; let w = dz * .02;
    for (const [o, q] of L) { const u = Math.min(b[2], o[2]) - Math.max(b[0], o[0]), v = Math.min(b[3], o[3]) - Math.max(b[1], o[1]); if (u > 0 && v > 0) { w += u * v / Math.min(q, .5); const X = (o[0] + o[2]) / 2, Y = (o[1] + o[3]) / 2; if (X > b[0] && X < b[2] && Y > b[1] && Y < b[3]) w += .35 } } P.push([x, z, w, b]) }
  let bs = 1e9, sp = null; for (const a of P) for (const b of P) { if (b[3][0] < a[3][2] - .01) continue; const w = a[2] + b[2] + (Math.abs(a[0] - r.home[0][0]) + Math.abs(b[0] - r.home[1][0])) * .008 + Math.abs(a[1] - b[1]) * .05; if (w < bs) { bs = w; sp = [[a[0], a[1]], [b[0], b[1]]] } }
  r.spk = k; r.spw = bs; return r.sp = sp || r.home.map(h => [h[0], h[1] - Math.max(0, Math.min(2.6, (A - 1.75) * 4.2))]);
}
const hm = i => { if (!V3.front || V3.front.k !== cur + camera.aspect) { const y = cam.y, q = cam.pitch, f = cam.focus, o = cam.shot, h = cam.th; cam.y = cam.pitch = 0; cam.focus = cam.shot = null; const g = goalCam(); V3.front = { p: g.p.clone(), t: g.t.clone(), th: cam.th, k: cur + camera.aspect }; cam.y = y; cam.pitch = q; cam.focus = f; cam.shot = o; cam.th = h } return spots()[i] };
function setRoom(id) { cur = id; for (const k in rooms) rooms[k].g.visible = k === id; const r = rooms[id], L = r.light; V3.hemi.color.set(L.sky); V3.hemi.groundColor.set(L.gnd); V3.hemi.intensity = L.hi; V3.key.color.set(L.key); V3.key.intensity = L.ki; scene.background = new THREE.Color(L.bg); pools.forEach((p, i) => { p.userData = { on: 1, b: 0 }; p.color.set(r.pool ? r.pool.c : 0xff9a4a); p.position.set(...r.torches[i]) }); chars.tori.at(...hm(0), .12); chars.momo.at(...hm(1), -.12); cam.yaw = cam.y = cam.pitch = cam.quad = 0; cam.focus = null }

/* ── 카메라 ── */
/* 방 한가운데를 중심으로, 보는 쪽의 반대편에 서서 한 바퀴 돎. 정면(0)은 전과 같은 구도 */
const tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3(), TH = Math.tan(20 * Math.PI / 180);
function goalCam() {
  let p, t; cam.th = TH; if (cam.shot) { p = cam.shot.p; t = cam.shot.t } else if (cam.focus) { const o = objs[cam.focus], k = Math.max(1, 1.25 / camera.aspect); t = o.at; const s = Math.sin(o.f || 0), c = Math.cos(o.f || 0), W = rooms[cur].W / 2 - 1.2; p = tmpP.set(Math.max(-W, Math.min(W, o.at.x * (o.f ? 1 : .94) + s * o.d * k)), o.at.y + (o.down ? 4 : o.up || 1), Math.max(-3.4, Math.min(BZ - 1.6, o.at.z + c * o.d * k))) } else {
    const r = rooms[cur], a = camera.aspect, W = r.W - .6, H = r.H || 8, d = Math.max(W / 2 / (TH * a), H / 2 / TH * .92) + (r.D || 0), D = Math.min(17.4, d), s = Math.sin(cam.y), c = Math.cos(cam.y), R = Math.max(1, D - 4.5 - CZ); cam.th = Math.min(.62, TH * d / D);
    p = tmpP.set(s * R, 4.9 - Math.max(0, cam.pitch) * 5, CZ + c * R); t = tmpT.set(-s * 8, H * .37 + cam.pitch * 16, CZ - c * 8);
  }
  return { p, t };
}
const quad = () => ((Math.round(cam.yaw / (Math.PI / 2)) % 4) + 4) % 4;
V3.turn = d => { if (d) cam.yaw = (Math.round(cam.yaw / (Math.PI / 2)) + d) * Math.PI / 2; else cam.yaw = Math.round(cam.yaw / (Math.PI * 2)) * Math.PI * 2; cam.pitch = 0; cam.focus = null };
/* 물건이 놓인 쪽으로 돌아봄 */
const off = o => Math.abs(Math.sin((cam.yaw - (o.f || 0)) / 2)), faceTo = o => { const f = o.f || 0; cam.yaw = f + Math.round((cam.yaw - f) / (Math.PI * 2)) * Math.PI * 2; cam.pitch = 0 };
/* 돌아본 쪽으로 친구들도 따라옴 */
function follow() { const k = quad(); if (k === cam.quad || cam.focus || cam.shot || dn || mode !== 'play') return; cam.quad = k; const a = k * Math.PI / 2, s = Math.sin(a), c = Math.cos(a), h = [hm(0), hm(1)], look = { x: s * 40, z: CZ + c * 40 }; ['tori', 'momo'].forEach((w, i) => { const e = i ? 1.7 : -1.7; if (k) chars[w].walk(e * c - 3.6 * s, CZ - e * s - 3.6 * c, look); else chars[w].walk(...h[i], look) }) }
V3.home = () => { cam.focus = null; cam.shot = null };
V3.focus = function (id, cb) { let o = objs[id]; if (!o) return cb && cb(); cam.shot = null; cam.focus = id; if (o.f && off(o) > .4) faceTo(o); ['tori', 'momo'].forEach((w, i) => chars[w].walk(o.st[i][0], o.st[i][1], o.at)); if (cb) setTimeout(cb, RM ? 0 : 620) };

/* 로고는 문이나 물건이 아니라 벽·하늘 모서리에: 둥근 모서리에 걸리지 않게 조금 안쪽(2026-12-27) */
function logoAt() {
  delete canvas.dataset.hjm; if (mode !== 'play' || !canvas.isConnected) return; const r = canvas.getBoundingClientRect(), s = Math.max(24, Math.min(54, Math.min(r.width, r.height) * .078)); if (r.width < 150) return; let best = null;
  for (const g of [8, 16, 24]) for (const k of ['tr', 'tl']) { const x = k === 'tr' ? r.right - g - s : r.left + g, y = r.top + g; if (!best && [[.5, .5], [.1, .1], [.9, .1], [.1, .9], [.9, .9]].every(([a, b]) => document.elementsFromPoint(x + a * s, y + b * s)[0] === canvas)) best = k + ':' + Math.round(s) + ':' + g }
  if (best) canvas.dataset.hjm = best;
}
let logoT = 0; const logoLater = () => { clearTimeout(logoT); logoT = setTimeout(logoAt, 260) };
/* ── 화면에 붙이기 ── */
V3.attach = function (el, md) {
  if (!el) return; box = el; el.insertBefore(canvas, el.firstChild); const ch = mode !== md; mode = md; logoLater(); cam.shot = null; ['tori', 'momo'].forEach(w => chars[w].root.scale.setScalar(md === 'play' ? CS : 1)); size(true); ((rooms.a || {}).winHide || []).forEach(q => q.visible = md !== 'win');
  V3.nav = null; if (md === 'play') { const n = V3.nav = document.createElement('div'); n.className = 'v3-nav'; n.innerHTML = '<button type="button" data-t="1" aria-label="왼쪽으로 돌아보기">◀</button><button type="button" data-t="0">정면 보기</button><button type="button" data-t="-1" aria-label="오른쪽으로 돌아보기">▶</button>'; n.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); V3.turn(+b.dataset.t) } }); el.appendChild(n) }
  if (md === 'start') { setRoom('a'); snap(true); chars.tori.at(-3.5, 40); chars.momo.at(3.5, 40); const s = el.dataset.cam ? el.dataset.cam.split(',').map(Number) : [0, 2.6, 8.6, 0, 2.35, -2]; cam.shot = { p: new THREE.Vector3(...s.slice(0, 3)), t: new THREE.Vector3(...s.slice(3)) } }
  if (md === 'story') { setRoom('a'); snap(false); objs.exit.k = 1; objs.exit.anim(1); objs.exit.hold = true; chars.tori.at(-1.5, 1.6, .2); chars.momo.at(1.5, 1.6, -.2); V3.talk('nar', '') }
  if (md === 'win') { setRoom('a'); snap(true); objs.exit.anim(1); objs.exit.k = 1; chars.tori.at(-2.05, -1.9, .25); chars.momo.at(2.05, -1.9, -.25); cam.shot = { p: new THREE.Vector3(0, 2.7, 9.4), t: new THREE.Vector3(0, 2.5, -2) }; party(); }
  if (ch) { const g = goalCam(); if (md === 'play' && !RM) { cam.p.copy(g.p).add(new THREE.Vector3(0, 1.5, 4)); cam.p.z = Math.min(cam.p.z, BZ - 1.4) } else cam.p.copy(g.p); cam.t.copy(g.t) }
};
function party() { if (mode !== 'win') return; chars.tori.play('Cheer', true); setTimeout(() => mode === 'win' && chars.momo.play('Cheer', true), 350); burst(new THREE.Vector3(0, 4, 0), 60); if (!RM) setTimeout(party, 3200) }
function snap(open) { for (const k in objs) { objs[k].k = 0; objs[k].hold = false; objs[k].anim && objs[k].anim(0) } if (open) (CFG.lit || []).forEach(k => { objs[k].anim(1); objs[k].k = 1 }) }
/* 엔진 상태 → 3D: 열린 물건은 열린 모습, 새로 나타난 물건은 솟아오름 */
V3.sync = function (sid, isOk, isVis) {
  getState = { isOk, isVis }; const ch = cur !== sid; if (ch) { setRoom(sid); const g = goalCam(); cam.p.copy(g.p).add(new THREE.Vector3(0, RM ? 0 : .8, RM ? 0 : 3)); cam.p.z = Math.min(cam.p.z, BZ - 1.4); cam.t.copy(g.t) }
  for (const id in objs) { const o = objs[id]; if (!isVis(id)) { o.vis = false; o.g.visible = false; o.ap = 0; continue } if (!o.vis && o.appear && !ch && o.r === rooms[cur]) { o.vis = true; o.g.visible = true; cam.shake = .5; tween(1.5, k => o.appear(k)) } else if (!o.vis) { o.vis = true; o.g.visible = true; o.appear && o.appear(1) } o.hold = false; const k = isOk(id) ? 1 : 0; if (o.anim && o.k !== k && !o.busy) { o.k = k; o.anim(k) } }
};
V3.opened = function (id, label, done, cb) {
  const o = objs[id]; if (!o) { cb(); return } cam.shot = null; cam.focus = id; label3(label); chars.momo.play('Interact', true); chars.tori.play(chars.tori.a.Spellcast_Raise ? 'Spellcast_Raise' : 'Interact', true);
  if (!done) { setTimeout(cb, RM ? 300 : 1100); return }
  const os = (CFG.openShot || {})[id]; if (os) cam.shot = { p: new THREE.Vector3(...os[0]), t: new THREE.Vector3(...os[1]) };
  o.busy = true; tween(1.05, k => { o.k = k; o.anim && o.anim(ease(k)) }, () => { o.busy = false; o.k = 1 }, .45);
  setTimeout(() => { burst(o.at.clone().add(new THREE.Vector3(0, .6, .8)), 34); chars.tori.play('Cheer', true); chars.momo.play('Cheer', true) }, RM ? 0 : 1000); setTimeout(cb, RM ? 500 : 2300);
};
function label3(t) { if (!box) return; box.querySelectorAll('.v3-tag').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'v3-tag'; d.textContent = t; box.appendChild(d); setTimeout(() => d.remove(), 2200) }
V3.travel = function (id, name, white, cb) {
  const f = document.createElement('div'); f.className = 'v3-fade' + (white ? ' v3-white' : ''); f.innerHTML = '<b></b>'; f.firstChild.textContent = name; (document.fullscreenElement || document.body).appendChild(f); const o = objs[id];
  if (o && !RM) { cam.focus = null; cam.shot = o.down ? { p: new THREE.Vector3(o.at.x, 1.7, o.at.z + 1.1), t: new THREE.Vector3(o.at.x, -2, o.at.z - .3), slow: 1 } : { p: new THREE.Vector3(o.at.x, 1.9, o.at.z + 1.2), t: new THREE.Vector3(o.at.x, 1.8, o.at.z - 6), slow: 1 }; chars.tori.walk(o.at.x - .5, o.at.z + .6, o.at); chars.momo.walk(o.at.x + .6, o.at.z + .9, o.at) }
  setTimeout(() => f.classList.add('on'), o && !RM ? 550 : 20); setTimeout(() => { cam.shot = null; cam.focus = null; cb(); setTimeout(() => { f.classList.remove('on'); setTimeout(() => f.remove(), 500) }, 350) }, RM ? 60 : o ? 1350 : 500);
};
/* 이야기 장면 */
V3.talk = function (w, text) {
  if (mode !== 'story') { return } ['tori', 'momo'].forEach(k => chars[k].talk = k === w ? 1 : 0); const P = (a, b, c) => new THREE.Vector3(a, b, c);
  if (w === 'tori') { cam.shot = { p: P(-.2, 2.3, 6.1), t: P(-1.1, 1.55, 1) }; chars.tori.play('Interact', true) } else if (w === 'momo') { cam.shot = { p: P(.2, 2.2, 6), t: P(1.1, 1.5, 1) }; chars.momo.play('Interact', true) } else cam.shot = { p: P(0, 4, 13), t: P(0, 2.5, -3) };
  const sh = CFG.story && CFG.story(text); if (sh) cam.shot = { p: P(...sh[0]), t: P(...sh[1]) };
};
V3.slam = () => { cam.shot = { p: new THREE.Vector3(0, 3, 6), t: new THREE.Vector3(0, 2.2, -4.5) }; tween(.32, k => { objs.exit.k = 1 - k; objs.exit.anim(1 - k * k) }, () => { cam.shake = 1; chars.tori.play('Jump_Full_Short', true); chars.tori.yaw = chars.momo.yaw = Math.PI }) };
V3.quiet = () => { ['tori', 'momo'].forEach(k => chars[k] && (chars[k].talk = 0)) };
V3.say = (w) => { if (mode === 'story') return; ['tori', 'momo'].forEach(k => chars[k].talk = k === w ? 1 : 0) };

/* 반짝이 조각 */
const bits = []; function burst(p, n) { if (RM) return; const cs = [0xffd24a, 0xff7a6b, 0x7ad0ff, 0x8ee07a, 0xffffff]; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(burst.g = burst.g || new THREE.PlaneGeometry(.11, .16), new THREE.MeshBasicMaterial({ color: cs[i % 5], side: THREE.DoubleSide })); m.position.copy(p); m.raycast = () => {}; const a = Math.random() * 6.28, s = 1 + Math.random() * 3; bits.push({ m, v: new THREE.Vector3(Math.cos(a) * s, 3 + Math.random() * 3.5, Math.sin(a) * s * .6 + .8), l: 1.9 }); scene.add(m) } }

/* ── 크기 · 되풀이 ── */
let sw = 0, sh = 0, q = Math.min(devicePixelRatio || 1, 1.75), slow = 0, frames = 0;
function size(f) { if (!box) return; const w = box.clientWidth, h = box.clientHeight; if (!w || !h || (!f && w === sw && h === sh)) return; sw = w; sh = h; logoLater(); renderer.setPixelRatio(q); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (mode === 'play' && !cam.focus && !cam.quad && !cam.shot) { chars.tori.at(...hm(0), .12); chars.momo.at(...hm(1), -.12) } }
const pv = new THREE.Vector3();
function loop(ts) {
  requestAnimationFrame(loop); const t = ts / 1000, raw = Math.max(0, t - last), dt = Math.min(raw, .06); last = t;
  for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i], k = (performance.now() / 1000 - w.s) / w.d; if (k < 0) continue; w.fn(Math.min(1, k)); if (k >= 1) { tweens.splice(i, 1); w.cb && w.cb() } }
  if (!box || !box.isConnected || document.hidden) return; frames++; const m = document.querySelector('.es-modal'), dim = m && !m.hidden; if (dim && frames % 3 && !(view && (view.drag || view.n < 2))) { V3.acc = (V3.acc || 0) + dt; return } const D = dim ? Math.min(.12, (V3.acc || 0) + dt) : dt; V3.acc = 0;
  /* 느린 기기: 해상도 → 그림자 차례로 낮춤 */
  if (!dim && raw < .4) { slow = slow * .96 + raw * .04; if (frames % 50 === 0 && slow > .034) { if (q > .8) { q = Math.max(.75, q - .35); size(true) } else if (V3.key.shadow.mapSize.x > 1024) { V3.key.shadow.mapSize.set(1024, 1024); V3.key.shadow.map && V3.key.shadow.map.dispose(); V3.key.shadow.map = null } else if (V3.key.castShadow) V3.key.castShadow = false } }
  size(); const r = rooms[cur]; r.dyn.forEach(f => f(t, D)); chars.tori.up(D, t); chars.momo.up(D, t);
  cam.y += (cam.yaw - cam.y) * (RM ? 1 : 1 - Math.exp(-raw * 6)); follow();
  /* 횃불 빛 4개: 앞을 볼 때는 앞쪽, 돌아보면 뒤쪽 횃불로 옮겨 붙음 */
  const cy = cam.focus ? Math.cos(objs[cam.focus].f || 0) : cam.shot ? 1 : Math.cos(cam.y), bk = cy < -.05 ? 1 : 0; V3.hemi.intensity = r.light.hi * (1 + (r.light.bk == null ? .62 : r.light.bk) * (1 - cy)); V3.key.intensity = r.light.ki;
  pools.forEach((p, i) => { const u = p.userData; if (u.b !== bk) { u.on = Math.max(0, u.on - D * 5); if (!u.on) { u.b = bk; p.position.set(...(r.torches[i + bk * 4] || r.torches[i])) } } else u.on = Math.min(1, u.on + D * 4); p.intensity = u.on * (r.pool ? r.pool.i : 13 + Math.sin(t * 9 + i * 2) * 1.6 + Math.sin(t * 23 + i) * 1.1) }); glows.forEach((g, i) => { if (!g.isSprite) g.scale.y = 1 + Math.sin(t * 13 + i * 1.7) * .16 }); V3.dust.position.y = Math.sin(t * .2) * .3;
  for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.l -= D; b.v.y -= 7 * D; b.v.multiplyScalar(1 - D * .8); b.m.position.addScaledVector(b.v, D); b.m.rotation.x += D * 7; b.m.rotation.y += D * 5; if (b.l < 0) { scene.remove(b.m); b.m.material.dispose(); bits.splice(i, 1) } }
  if (V3.nav) V3.nav.classList.toggle('v3-away', Math.abs(Math.sin(cam.yaw / 2)) > .2);
  const g = goalCam(), sp = RM ? 1 : 1 - Math.exp(-raw * (cam.shot && cam.shot.slow ? 2.6 : 5)); cam.p.lerp(g.p, sp); cam.t.lerp(g.t, sp); camera.position.copy(cam.p); if (cam.shake > .01 && !RM) { camera.position.x += Math.sin(t * 70) * .09 * cam.shake; camera.position.y += Math.sin(t * 83) * .09 * cam.shake; cam.shake *= Math.exp(-D * 4) } const fv = 2 * Math.atan(cam.th) * 180 / Math.PI; if (Math.abs(camera.fov - fv) > .02) { camera.fov += (fv - camera.fov) * sp; camera.updateProjectionMatrix() } camera.lookAt(cam.t); if (dim) big(); else view = null; if (frames % 4 === 0 || dim) thumbs(); renderer.render(scene, camera);
  box.querySelectorAll('.v3-pin').forEach(e => { const o = objs[e.dataset.o]; if (!o) return; pv.copy(o.pin || o.at); pv.x += Math.sin(o.f || 0) * .35; pv.z += Math.cos(o.f || 0) * .35; pv.project(camera); const on = pv.z < 1 && Math.abs(pv.x) < 1.02 && Math.abs(pv.y) < 1.02 && !cam.shot; e.style.transform = `translate(${((pv.x + 1) / 2 * sw).toFixed(1)}px,${((1 - pv.y) / 2 * sh).toFixed(1)}px)`; e.classList.toggle('v3-off', !on); if (!on && !dn && !cam.shot && !cam.focus && off(o) > .1 && (e.matches('.es-pulse,.es-appear') || (e === document.activeElement && e.matches(':focus-visible')))) faceTo(o); const X = (pv.x + 1) / 2 * sw; e.style.setProperty('--sx', (X < 75 ? 75 - X : X > sw - 75 ? sw - 75 - X : 0).toFixed(0) + 'px') });
}

/* ── 크게 보기: 방 안의 진짜 물건을 가까이서 비춤(끌면 돌아감). 지도·쪽지는 책상 위 종이로 ── */
const eye = new THREE.PerspectiveCamera(32, 1.33, .05, 140), bx = new THREE.Box3(), v3 = (x, y, z) => new THREE.Vector3(x, y, z); let SHEET = null, view = null;
function measure(o) { const inv = new THREE.Matrix4(), b = new THREE.Box3(), q = new THREE.Box3(), m = new THREE.Matrix4(); o.g.updateWorldMatrix(true, true); inv.copy(o.g.matrixWorld).invert(); (function go(n) { if (!n.visible) return; if (n.isMesh && n.material.blending !== THREE.AdditiveBlending) { n.geometry.boundingBox || n.geometry.computeBoundingBox(); b.union(q.copy(n.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, n.matrixWorld))) } n.children.forEach(go) })(o.g); o.box = b }
/* 물건 속 작은 곳의 자리(물건 기준): 방 파일의 kids가 있으면 그 자리, 없으면 그림에서의 자리 비율 */
function spot(o, k) { const c = (CFG.kids || {})[k.id], b = o.box; return c ? v3(...c) : v3(b.min.x + (b.max.x - b.min.x) * Math.min(.95, Math.max(.05, (k.x + k.w / 2) / k.pw)), b.max.y - (b.max.y - b.min.y) * Math.min(.93, Math.max(.07, (k.y + k.h / 2) / k.ph)), b.max.z) }
function aimAt(sp, asp, yaw, pit) {
  if (sp.f) { const a = sp.f.w / sp.f.h, d = Math.max(1, a / asp) * 3.9 / 1.0; eye.fov = 32; const e = .98 + pit * .5; eye.position.set(Math.sin(yaw) * Math.cos(e) * d, Math.sin(e) * d, Math.cos(yaw) * Math.cos(e) * d); eye.up.set(0, 1, 0); eye.lookAt(0, 0, 0); return }
  const o = objs[sp.id], c = (CFG.close || {})[sp.id] || o.close || {}, b = o.box, S = o.g.scale, T = Math.tan(16 * Math.PI / 180), f = o.f || 0; let ry = o.g.rotation.y - f; ry = Math.atan2(Math.sin(ry), Math.cos(ry)); let t, d;
  if (sp.kid) { t = o.g.localToWorld(spot(o, sp.kid)); d = sp.kid.d || 2.6 } else { t = o.g.localToWorld(b.getCenter(v3(0, 0, 0))); const w = (b.max.x - b.min.x) * S.x, h = (b.max.y - b.min.y) * S.y, z = (b.max.z - b.min.z) * S.z, fit = Math.max(h / 2 / T, w / 2 / (T * asp)) * 1.12 + z / 2; d = fit; if (fit > o.d * 2.1) { d = o.d * 2.1; t = o.at.clone() } if (c.at) t = v3(...c.at); if (c.d) d = c.d * Math.max(1, 1.33 / asp) }
  const a = f + Math.max(-.6, Math.min(.6, ry)) + (c.yaw || 0) + yaw, e = Math.max(-.12, Math.min(1.2, (c.up != null ? c.up : Math.min(.55, Math.atan((o.up || .8) * .75 / o.d))) + pit)); eye.fov = c.fov || 32; eye.position.set(t.x + Math.sin(a) * Math.cos(e) * d, Math.max(.25, t.y + Math.sin(e) * d), t.z + Math.cos(a) * Math.cos(e) * d); const W = rooms[o.r === rooms[cur] ? cur : Object.keys(rooms).find(k => rooms[k] === o.r)].W / 2 - .4; eye.position.x = Math.max(-W, Math.min(W, eye.position.x)); eye.position.z = Math.max(-4.7, Math.min(BZ - .3, eye.position.z)); eye.lookAt(t);
}
const sheets = {};
function sheetScene(f) {
  if (!SHEET) { const s = new THREE.Scene(); s.background = new THREE.Color(0x4a2f1f); s.add(new THREE.HemisphereLight(0xfff4e2, 0x7a5236, 1.5)); const k = new THREE.DirectionalLight(0xffe6bf, 2.6); k.position.set(-3, 4.2, 2.4); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); Object.assign(k.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 12 }); k.shadow.bias = -.001; s.add(k); for (let i = 0; i < 9; i++) { const q = mesh(rbox(12, .2, .96, .03), mat([0x9a6a42, 0x8a5c38, 0xa5744a][i % 3], .7), 0, -.12, -4 + i); q.receiveShadow = true; s.add(q) } const c = new THREE.Group(); c.add(mesh(cyl(.1, .1, .5), mat(0xfbf3e0, .8), 0, .25, 0), mesh(cyl(.24, .28, .06), GOLD(), 0, .03, 0)); const fl = mesh(new THREE.ConeGeometry(.05, .17, 10), mat(0xffb84a, .3, 0, 1), 0, .6, 0), gl = glow(0xffc870, 1.4, .6); gl.position.y = .6; c.add(fl, gl); c.position.set(-1.75, 0, -1.05); s.add(c); const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ roughness: .9 })), bk = new THREE.Mesh(m.geometry, new THREE.MeshStandardMaterial({ color: 0xe9d6a6, roughness: 1, side: THREE.BackSide })); m.castShadow = m.receiveShadow = true; s.add(m, bk); SHEET = { s, m, bk } }
  const key = JSON.stringify([f.art, f.p, f.open]), a = f.w / f.h; let e = sheets[key]; if (!e) { const W = a > 1.25 ? 2.7 : 2.16 * a, H = W / a, g = new THREE.PlaneGeometry(W, H, 28, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / W * 2, y = p.getY(i) / H * 2, r = Math.max(0, Math.abs(x) - .72) / .28, q = Math.max(0, y - .75) / .25; p.setXYZ(i, p.getX(i), .012 + .26 * r * r + .1 * q * q * (x > 0 ? 1 : .4) + .012 * Math.sin(x * 5 + y * 3), -p.getY(i)) } g.computeVertexNormals(); const t = artTex(f.art, f.w, f.h, f.p, Math.min(8, 1000 / f.w), f.open, '#f6e7bf'); e = sheets[key] = { g, t } }
  SHEET.m.geometry = SHEET.bk.geometry = e.g; if (SHEET.m.material.map !== e.t) { SHEET.m.material.map = e.t; SHEET.m.material.needsUpdate = true } return SHEET.s;
}
function lights(r) { const L = r.light; V3.hemi.color.set(L.sky); V3.hemi.groundColor.set(L.gnd); V3.key.color.set(L.key); V3.key.intensity = L.ki; scene.background.set(L.bg) }
function shoot(sp, cv, yaw = 0, pit = 0, sx = 0) {
  const asp = cv.width / cv.height, pr = renderer.getPixelRatio(), h = Math.min(sh, sw / asp), w = h * asp, was = rooms[cur]; let S = scene, undo = [];
  if (sp.f) { S = sheetScene(sp.f); eye.aspect = asp; aimAt(sp, asp * (1 - 2 * sx), yaw, pit) } else {
    const o = objs[sp.id], r = o.r, hide = g => { if (g.visible) { g.visible = false; undo.push(() => g.visible = true) } }; hide(chars.tori.root); hide(chars.momo.root); hide(V3.dust); bits.forEach(b => hide(b.m)); if (r !== was) { hide(was.g); r.g.visible = true; undo.push(() => { r.g.visible = false; lights(was) }); lights(r) }
    if (!o.g.visible) { o.g.visible = true; undo.push(() => o.g.visible = false) } eye.aspect = asp; aimAt(sp, asp * (1 - 2 * sx), yaw, pit); const tp = sp.kid ? o.g.localToWorld(spot(o, sp.kid)) : o.at, hp = v3(0, 0, 0), B = o.box, aims = (sp.kid ? [[0, 0]] : [[0, 0], [-.44, .4], [.44, .4], [-.44, -.3], [.44, -.3], [0, .42]]).map(([x, y]) => { const e = sp.kid ? tp : o.g.localToWorld(v3((B.min.x + B.max.x) / 2 + x * (B.max.x - B.min.x), (B.min.y + B.max.y) / 2 + y * (B.max.y - B.min.y), (B.min.z + B.max.z) / 2)); return [new THREE.Ray(eye.position, e.clone().sub(eye.position).normalize()), e.distanceTo(eye.position)] });
    for (const k in objs) { const q = objs[k]; if (q === o || q.r !== r || !q.g.visible) continue; bx.copy(q.box).applyMatrix4(q.g.matrixWorld); if (bx.containsPoint(eye.position) || aims.some(([R, D]) => R.intersectBox(bx, hp) && hp.distanceTo(eye.position) < D - 1.1)) hide(q.g) }
    const bk = Math.cos(o.f || 0) < 0 ? 1 : 0, P = pools.map(p => [p.position.clone(), p.intensity, p.color.getHex()]), hi = V3.hemi.intensity; pools.forEach((p, i) => { p.position.set(...(r.torches[i + bk * 4] || r.torches[i])); p.intensity = r.pool ? r.pool.i : 14; p.color.set(r.pool ? r.pool.c : 0xff9a4a) }); V3.hemi.intensity = Math.max(1, r.light.hi * (1 + (r.light.bk == null ? .62 : r.light.bk) * bk * 2)) * 1.12; undo.push(() => { pools.forEach((p, i) => { p.position.copy(P[i][0]); p.intensity = P[i][1]; p.color.setHex(P[i][2]) }); V3.hemi.intensity = hi });
  }
  if (sx) eye.setViewOffset(1000, 1000 / asp, sx * 1000, 0, 1000, 1000 / asp); else eye.clearViewOffset(); eye.updateProjectionMatrix(); eye.updateMatrixWorld(); renderer.setViewport(0, 0, w, h); renderer.setScissor(0, 0, w, h); renderer.setScissorTest(true); renderer.render(S, eye); renderer.setScissorTest(false); renderer.setViewport(0, 0, sw, sh);
  cv.getContext('2d').drawImage(canvas, 0, canvas.height - Math.round(h * pr), Math.round(w * pr), Math.round(h * pr), 0, 0, cv.width, cv.height); undo.reverse().forEach(f => f());
}
V3.shot = (sp, w = 640, h = 480) => { const c = document.createElement('canvas'); c.width = w; c.height = h; shoot(sp, c); return c.toDataURL('image/jpeg', .85) };
/* 크게 보기 칸: <div class="v3-big" data-c='{id|f|kid}'>. 숨은 곳 표시도 함께 옮김 */
function big() {
  const el = document.querySelector('.es-modal:not([hidden]) .v3-big'); if (!el) { view = null; return } if (!view || view.el !== el) { const cv = el.querySelector('canvas'), r = cv.getBoundingClientRect(), gs = getComputedStyle(el), fit = gs.getPropertyValue('--fit').trim() === '1' && r.height > 40, a = fit ? r.width / r.height : el.closest('.es-wide') ? 2 : 4 / 3, k = Math.min(2, Math.max(1.5, devicePixelRatio || 1)); cv.width = Math.round(Math.min(1100, Math.max(320, r.width * k))); cv.height = Math.round(cv.width / a); const c = JSON.parse(el.dataset.c); view = { el, cv, c, a, fit, sx: fit ? +gs.getPropertyValue('--bx') || 0 : 0, yaw: 0, pit: 0, y: 0, p: 0, pins: [...el.querySelectorAll('.v3-kid')], n: 0 } }
  const V = view, z = !!el.closest('.es-zoom'); if (V.fit && V.n % 10 === 9) { const q = V.cv.clientWidth / Math.max(1, V.cv.clientHeight); if (Math.abs(q - V.a) > .02) { view = null; return } } if (z !== V.z) { if (V.z != null && V.fit) { view = null; return } V.z = z; const w = Math.round(Math.min(1200, V.cv.clientWidth * 1.5)); if (w > V.cv.width) { const a = V.cv.width / V.cv.height; V.cv.width = w; V.cv.height = Math.round(w / a) } }
  V.y += (V.yaw - V.y) * (RM ? 1 : .35); V.p += (V.pit - V.p) * (RM ? 1 : .35); shoot(V.c, V.cv, V.y, V.p, V.sx); V.n++;
  if (V.pins.length) { const o = objs[V.c.id]; V.pins.forEach(e => { pv.copy(o.g.localToWorld(spot(o, JSON.parse(e.dataset.k)))).project(eye); e.style.left = Math.max(5, Math.min(95, (pv.x + 1) * 50)) + '%'; e.style.top = Math.max(6, Math.min(94, (1 - pv.y) * 50)) + '%' }) }
}
/* 수첩·본문 속 작은 단서 사진 */
const shots = {}; function thumbs() { const e = [...document.querySelectorAll('img.v3-ph:not([src])')].find(x => x.offsetParent); if (!e) return; const k = e.dataset.c, sp = JSON.parse(k); if (sp.f) { sheetScene(sp.f); if (!SHEET.m.material.map.userData.ok) return } e.src = shots[k] || (shots[k] = V3.shot(sp)) }
let bd = null; document.addEventListener('pointerdown', e => { const el = e.target.closest('.v3-big'); bd = el && view && !e.target.closest('.v3-kid') ? { x: e.clientX, y: e.clientY, yaw: view.yaw, pit: view.pit, m: 0 } : null });
document.addEventListener('pointermove', e => { if (!bd || !view) return; const dx = e.clientX - bd.x, dy = e.clientY - bd.y; if (Math.hypot(dx, dy) > 6) bd.m = 1; if (bd.m) { view.yaw = Math.max(-.85, Math.min(.85, bd.yaw - dx / 220)); view.pit = Math.max(-.25, Math.min(.6, bd.pit + dy / 300)); view.drag = 1 } });
let bm = 0;['pointerup', 'pointercancel'].forEach(k => document.addEventListener(k, () => { if (bd) { bm = bd.m; if (view) view.drag = 0 } bd = null }));
document.addEventListener('click', e => { if (bm && e.target.closest('.v3-big')) { e.stopPropagation(); e.preventDefault() } bm = 0 }, true);

/* ── 누르기 · 끌어서 둘러보기 ── */
const ray = new THREE.Raycaster(), nd = new THREE.Vector2(); let dn = null, moved = false;
function hit(e) { const b = canvas.getBoundingClientRect(); nd.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(nd, camera); const L = []; for (const k in objs) if (objs[k].r === rooms[cur] && objs[k].vis) L.push(objs[k].g); const h = ray.intersectObjects(L, true).filter(x => !x.object.isSprite)[0]; return h ? h.object.userData.oid : null }
document.addEventListener('pointerdown', e => { if (mode !== 'play' || !box || !box.contains(e.target) || e.target.closest('.v3-nav')) return; dn = { x: e.clientX, y: e.clientY, yaw: cam.yaw, pitch: cam.pitch }; moved = false });
document.addEventListener('pointermove', e => {
  if (mode !== 'play' || !box) return; if (dn) { const dx = e.clientX - dn.x, dy = e.clientY - dn.y; if (Math.hypot(dx, dy) > 7) moved = true; if (moved) { cam.yaw = dn.yaw + dx / sw * 2.2; cam.pitch = Math.max(-.14, Math.min(.3, dn.pitch + dy / sh * .7)) } return }
  if (e.pointerType !== 'mouse') return; const id = e.target === canvas ? hit(e) : null; canvas.style.cursor = id ? 'pointer' : 'grab'; box.querySelectorAll('.v3-pin').forEach(p => p.classList.toggle('v3-hov', p.dataset.o === id));
});
['pointerup', 'pointercancel'].forEach(k => document.addEventListener(k, () => { dn = null }));
document.addEventListener('click', e => { if (moved && box && box.contains(e.target)) { e.stopPropagation(); e.preventDefault(); moved = false; return } if (mode === 'play' && e.target === canvas) { const id = hit(e), p = id && box.querySelector('.v3-pin[data-o="' + id + '"]'); if (p) { e.stopPropagation(); p.dispatchEvent(new MouseEvent('click', { bubbles: true })) } } }, true);
V3._ = { objs, rooms, chars, cam, get draws() { return renderer.info.render } };

export { lkPlate, LKQ, paper, txt, tag, beam, lidbox, keypad, cabinet, rock, palm, cavern, crystals, outside, bulbs, tube, awning, balloon, plush, boards, shell, outdoors, win, doorM, pendant, pile, glow, tween, b64, mat, mesh, starShape, artTex, canTex, plane, framed, sign, shaft, room, put, bake, torch, obj, wallRow, sides, putN, rear, floor, doorway, add, ceiling, flame, chandelier, hearth, bookcase, globe, rugRect, crown, shapeStar, lerp, ease, HEX, GOLD, WOOD, DWOOD, STEEL, STONE, CLOTH, INK, BZ, CZ, RM, rooms, objs, scene, M, FACE, glows, chars, cam, V3, rbox, cyl, starGeo, load };
