/* 돌아가는 지구본: 땅은 얇은 판을 겹쳐 도톰하게, 그 위에 상징물·깃발·비행기. 지도 그림은 geo/bake.js */
import * as THREE from 'three';
import { M, G, at, R, S, two, N, el, bx, cy, cn, to, one } from '../seodang3d/things.js';
const PI = Math.PI, DG = PI / 180; export const RR = 5;
export const vec = (la, lo, r = 1) => new THREE.Vector3(Math.cos(la * DG) * Math.cos(lo * DG), Math.sin(la * DG), -Math.cos(la * DG) * Math.sin(lo * DG)).multiplyScalar(r);
/* 땅 위에 세우기: 위쪽=땅에서 바깥, 앞=남쪽 */
export function stand(o, la, lo, r = RR + .1) { const n = vec(la, lo), e = new THREE.Vector3(-Math.sin(lo * DG), 0, -Math.cos(lo * DG)), s = new THREE.Vector3().crossVectors(e, n); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(e, n, s)); o.position.copy(n).multiplyScalar(r); return o }
const cloud = (k, i) => S(one(G(...[[0, 0, 0, .4], [-.42, -.06, .03, .28], [.43, -.05, .02, .3], [.1, .1, -.14, .3], [-.18, .1, .1, .26]].map(([x, y, z, r]) => el(r, 0xffffff, x, y, z, 1, .8, 1)))), k);
export function world(img) { const g = G(), u = g.userData, tilt = u.tilt = G(), spin = u.spin = G(); tilt.add(spin); g.add(tilt);
  const T = new THREE.TextureLoader().load(img); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; T.generateMipmaps = true;
  const sea = new THREE.Mesh(new THREE.SphereGeometry(RR, 96, 64), new THREE.MeshStandardMaterial({ color: 0x3f97cf, roughness: .35, emissive: 0x1a5f94, emissiveIntensity: .25 })); sea.receiveShadow = true; spin.add(sea);
  const side = new THREE.MeshStandardMaterial({ map: T, alphaTest: .5, color: 0xb8a68e, roughness: 1 }), top = new THREE.MeshStandardMaterial({ map: T, alphaTest: .5, roughness: .85, emissive: 0xffffff, emissiveMap: T, emissiveIntensity: .12 }); N(7, i => { const m = new THREE.Mesh(new THREE.SphereGeometry(RR + .016 * (i + 1), 96, 64), i === 6 ? top : side); m.receiveShadow = i === 6; spin.add(m) });
  /* 적도 */ spin.add(R(new THREE.Mesh(new THREE.TorusGeometry(RR + .004, .012, 6, 140), new THREE.MeshBasicMaterial({ color: 0xbfe2f5 })), PI / 2));
  u.cl = G(...N(13, i => { const c = cloud(.5 + (i % 4) * .14, i); stand(c, [48, -30, 12, -52, 62, -8, 28, -40, 8, 70, -20, 38, -62][i], i * 57, RR + 1.15 + (i % 3) * .12); return c })); u.cl.traverse(m => { m.castShadow = false }); g.add(u.cl);
  /* 아래에 깔린 구름 */
  u.fl = G(...N(12, i => { const a = i / 12 * PI * 2; return at(cloud(1.7 + (i % 3) * .5, i), Math.sin(a) * (8.5 + i % 2 * 2.4), -5.6 - (i % 3) * .5, Math.cos(a) * 5 - 5) })); u.fl.traverse(m => m.castShadow = false); g.add(u.fl);
  u.set = (y, x) => { spin.rotation.y = y; tilt.rotation.x = x }; return g }
export const yaw = lo => -PI / 2 - lo * DG;
export function plane(c) { const w = 0xffffff, g = one(G(el(.5, w, 0, 0, 0, 2.1, .52, .52), el(.16, 0x9fd4ee, .78, .12, 0, 1.2, .8, 1.5), G(...two(s => R(bx(.52, .06, 1.15, c, -.08, -.04, s * .66, .02), 0, s * .32, 0))), ...two(s => cy(.11, .1, .36, 0x5a6270, 0, 0, 0, 16)).map((m, i) => at(R(m, 0, 0, PI / 2), .1, -.17, (i ? -1 : 1) * .55)), ...two(s => bx(.28, .05, .42, c, -.86, .08, s * .24, .02)), R(bx(.36, .46, .06, c, -.9, .34, 0, .02), 0, 0, .3), ...N(5, i => two(s => bx(.09, .09, .02, 0x3a5a7a, .42 - i * .2, .08, s * .25, .01))).flat())); return G(R(g, 0, -PI / 2)) }
export function pin(c) { const h = new THREE.Mesh(new THREE.SphereGeometry(.42, 10, 8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); h.position.y = .35; const g = G(one(G(at(R(cn(.075, .34, 0x23303f, 0, 0, 0, 14), PI), 0, .17, 0), el(.16, c, 0, .42, 0), el(.085, 0xe5383b, 0, .5, .1))), h); return g }
export function flag(img) { const T = new THREE.TextureLoader().load(img); T.colorSpace = THREE.SRGBColorSpace; const p = new THREE.PlaneGeometry(.92, .69, 14, 1), a = p.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, Math.sin((a.getX(i) + .46) * 6) * .045 * (a.getX(i) + .46) * 1.4); p.computeVertexNormals(); const m = new THREE.Mesh(p, new THREE.MeshStandardMaterial({ map: T, side: THREE.DoubleSide, roughness: .8, emissive: 0xffffff, emissiveMap: T, emissiveIntensity: .2 })); m.position.set(.48, 1.32, 0); return G(cy(.025, .025, 1.75, 0xdfe5ec, 0, .87, 0, 10), el(.05, 0xe8b83c, 0, 1.76, 0), cy(.16, .2, .07, 0x8a94a4, 0, .035, 0, 22), m) }
