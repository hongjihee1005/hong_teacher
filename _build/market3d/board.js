/* 수학 장터 — 두 단으로 된 장터에 가게 열 곳(간판에 수), 모둠마다 장바구니 자리. 앞 +z */
import * as THREE from 'three';
import { M, G, at, R, S, two, N, el, bx, cy, cn, to, lt, flat, one, house, glow } from '../seodang3d/things.js';
import { tree, pine, flower } from '../escape3d/outdoor_parts.js';
import { good } from '../shop3d/goods.js';
import { canTex, TEAM } from '../board3d/eng.js';
const PI = Math.PI;
export const ITEM = [['apple', '사과'], ['pear', '배'], ['grape', '포도'], ['peach', '복숭아'], ['tang', '귤'], ['banana', '바나나'], ['cake', '케이크'], ['teddy', '곰 인형'], ['ball', '공'], ['rocket', '로켓']];
/* 가게 자리: 0~4 아래 단, 5~9 위 단 */
export const SHOP = N(10, i => ({ x: (i % 5 - 2) * 3.9, y: i < 5 ? 0 : 1.7, z: i < 5 ? -1.4 : -6 })), door = i => new THREE.Vector3(SHOP[i].x, SHOP[i].y + .06, SHOP[i].z + 1.62), MAT = (i, n) => new THREE.Vector3(n > 4 ? 0 : (i - (n - 1) / 2) * (n > 3 ? 4.7 : 5.4), .06, 4.6);
const AW = [0xd8503a, 0xe8a02c, 0x3f8f6a, 0x3a78b4, 0xb8568a];
function awning(c) { const g = G(), w = 3.1, n = 9; for (let i = 0; i < n; i++) { const m = bx(w / n + .004, .05, 1.75, i % 2 ? 0xfff8ea : c, (i - (n - 1) / 2) * w / n, 0, 0, .01); g.add(m, S(cy(w / n / 2, w / n / 2, .05, i % 2 ? 0xfff8ea : c, (i - (n - 1) / 2) * w / n, -.02, .875, 18), 1, 1, .9)) } return R(g, .3, 0, 0) }
function stall(i) {
  const c = AW[(i * 2 + (i > 4 ? 1 : 0)) % 5], g = G(one(G(bx(2.8, .95, 1.1, 0x9a6a40, 0, .48, 0, .04), ...N(7, k => bx(.035, .8, .03, 0x7a4e2c, -1.2 + k * .4, .46, .56, .01)), bx(3, .1, 1.35, 0xc99a62, 0, 1, .04, .03), ...two(s => G(cy(.055, .065, 2.75, 0x8a5a34, s * 1.42, 1.38, -.55, 10), cy(.05, .06, 2.25, 0x8a5a34, s * 1.42, 1.12, .62, 10))), bx(3, 1.4, .06, 0xead2a8, 0, 1.7, -.6, .02), at(awning(c), 0, 2.55, .1))));
  const id = ITEM[i][0], gs = G(); N(id === 'cake' || id === 'teddy' || id === 'rocket' ? 3 : 4, (k, L) => { const n = id === 'cake' || id === 'teddy' || id === 'rocket' ? 3 : 4, o = good(id).clone(); o.scale.multiplyScalar(id === 'teddy' ? .74 : .6); o.position.set((k - (n - 1) / 2) * (2.5 / n), 1.06, .12 + (k % 2) * .22); gs.add(o) }); g.add(one(gs));
  const bd = G(one(G(cy(.62, .62, .1, 0x5b3a22, 0, 0, 0, 40), cy(.04, .04, .5, 0x8a5a34, 0, 0, .55, 8)))); bd.rotation.x = PI / 2; bd.position.set(0, 3.22, .55); g.add(bd); g.userData.bd = bd; const p = SHOP[i]; g.position.set(p.x, p.y, p.z); return g
}
const face = t => canTex(256, 256, (x, W) => { x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(W / 2, W / 2, 126, 0, 7); x.fill(); x.fillStyle = '#3A2418'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${t > 9 ? 138 : 164}px 'Gothic A1',sans-serif`; x.fillText(t, W / 2, W / 2 + 10) });
export const lantern = c => G(el(.24, c, 0, 0, 0, 1, .9, 1), cy(.13, .15, .07, 0x3a2418, 0, .21, 0, 14), cy(.15, .13, .07, 0x3a2418, 0, -.21, 0, 14), cy(.012, .012, .22, 0xd8503a, 0, -.34, 0, 5));
export function world() {
  const g = new THREE.Group(), b = G(bx(90, .5, 70, 0xe9cfa0, 0, -.25, 0, .05), bx(30, 1.7, 9, 0xd9b98c, 0, .85, -8.05, .08), bx(30, .12, 9.06, 0xe6cfa4, 0, 1.66, -8.05, .04), ...N(15, i => G(bx(1.96, .5, .12, i % 2 ? 0xc9a678 : 0xc2a072, -14 + i * 2, .3, -3.54, .05), bx(1.96, .5, .12, i % 2 ? 0xbf9c6e : 0xcbaa7e, -14 + i * 2, .85, -3.54, .05))), ...two(s => G(...N(4, k => bx(2.2, .42, .55, 0xcbb089, s * 12, .21 + k * .42, -1.6 - k * .52, .04)))));
  b.traverse(m => { if (m.isMesh) m.receiveShadow = true }); g.add(one(b));
  const bk = G(); [[-13, -13.5, .3], [-6.5, -14.6, -.1], [.6, -14.4, .06], [7.6, -14.8, .12], [14, -13.4, -.3]].forEach(([x, z, r], i) => bk.add(at(R(S(house({ w: 4.6 - (i % 2) * .7, d: 2.6 }), 1, 1, 1), 0, r), x, 1.7, z)));[[-17, -10], [-10, -12.2], [10.9, -12], [17, -10.5], [-15.6, -3], [15.8, -2.6], [-3, -17], [4, -17.5]].forEach(([x, z], i) => { const t = tree(.95 + (i % 3) * .15, [0x6fae58, 0x86bc5e, 0xe9a24c][i % 3]); t.position.set(x, Math.abs(x) > 15 && z > -4 ? 0 : 1.6, z); bk.add(t) }); g.add(one(bk));
  /* 등불 줄 */
  const L = []; [[-10.4, 10.4, 5.6, -3.1, 11], [-10.4, 10.4, 6.9, -8.4, 11]].forEach(([a, c, y, z, n]) => { const pt = N(21, i => new THREE.Vector3(a + (c - a) * i / 20, y - Math.sin(i / 20 * PI) * .75, z)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), 40, .018, 5), M(0x5b3a22)), ...two(s => cy(.09, .11, y, 0x8a5a34, s * 10.4, y / 2, z, 10))); N(n, i => { const k = (i + .5) / n, o = one(lantern([0xe0573c, 0x3a78b4, 0xf0b040][i % 3])); o.position.set(a + (c - a) * k, y - Math.sin(k * PI) * .75 - .3, z); g.add(o); L.push(o) }) });
  const st = N(10, i => { const s = stall(i); g.add(s); return s }), fc = st.map(s => { const m = new THREE.Mesh(new THREE.CircleGeometry(.56, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); m.position.set(0, 3.22, .615); s.add(m); return m });
  const rg = st.map((s, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(.68, .075, 10, 44), new THREE.MeshBasicMaterial({ color: 0xffb21a, toneMapped: false })); m.position.set(0, 3.22, .6); m.visible = false; s.add(m); return m });
  g.userData = { st, rg, num(i, n) { fc[i].material.map && fc[i].material.map.dispose(); fc[i].material.map = face(n); fc[i].material.needsUpdate = true }, step(t) { L.forEach((o, i) => o.rotation.z = Math.sin(t * 1.1 + i * .7) * .12) } }; return g
}
/* 모둠 자리: 색 돗자리와 바구니 */
export function mat(i) { const c = TEAM[i][2], g = G(one(G(bx(3.7, .06, 1.8, c, 0, .03, 0, .02), bx(3.4, .07, 1.5, 0xfff8ea, 0, .035, 0, .02)))); g.children[0].traverse(m => m.receiveShadow = true); return g }
export const buy = i => { const o = G(good(ITEM[i][0]).clone()); o.children[0].scale.multiplyScalar(.62); return one(G(o)) };
export const coin = () => R(G(cy(.24, .24, .07, 0xe8b83c, 0, 0, 0, 30), cy(.18, .18, .08, 0xf6d572, 0, 0, 0, 30), bx(.1, .09, .1, 0xb8842a, 0, 0, 0, .01)), 0, 0, 0);
