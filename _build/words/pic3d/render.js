/* 장면 → 투명 바탕 그림. window.shot(이름) */
import { THREE } from './base.js';
import { SC as SJ } from '../../saja3d/scenes.js';
import * as K from './all.js';
import { wire } from './kit.js';
import { make } from '../../seodang3d/things.js';
import { person as beast } from '../../shop3d/goods.js';
import { person as folk, HAN } from '../../shop3d/human.js';
const S = Object.assign({}, ...Object.values(K)), W = 960, HH = 720;
const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(W, HH); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping; document.body.append(r.domElement);
window.names = Object.keys(S); window.saja = Object.keys(SJ);
window.shot = (n, o = {}) => {
  const sc = new THREE.Scene(), g = new THREE.Group(); sc.add(g); const put = (m, x = 0, y = 0, z = 0, k, ry) => { const q = new THREE.Group(); q.add(m); if (k != null) q.scale.setScalar(k); if (ry != null) q.rotation.y = ry; q.position.set(x, y, z); g.add(q); return q };
  if (S[n]) S[n](wire(put)); else { const on = [], A = { m: (m, x = 0, y = 0, z = 0, k, ry) => { m.position.set(x, y, z); if (k != null) m.scale.multiplyScalar(k); if (ry != null) m.rotation.y = ry; g.add(m); return m }, a: L => { L.forEach(m => g.add(m)); return L }, o: (c, x, y, z, h, w) => { const m = make(c, h, w); m.position.set(x, y, z); g.add(m); return m }, p: (i, x, z, ry = 0, k = 1) => { const m = i === '원숭이' ? beast(10) : folk(HAN[i]); m.position.set(x, 0, z); m.rotation.y = ry; m.scale.setScalar(k); g.add(m); return m }, on: f => on.push(f) }; SJ[n][1](A); on.forEach(f => f(o.t ?? 1.3)) }
  sc.add(new THREE.HemisphereLight(0xffffff, 0xcbbfae, 1.75)); const d = new THREE.DirectionalLight(0xfff3dd, 2.3); d.position.set(-4, 9, 7); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); d.shadow.radius = 5; d.shadow.bias = -.0006; d.shadow.normalBias = .03; sc.add(d); const f = new THREE.DirectionalLight(0xdde8ff, .7); f.position.set(6, 3, 5); sc.add(f);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .17 })); pl.rotation.x = -Math.PI / 2; pl.position.y = -.005; pl.receiveShadow = true; sc.add(pl);
  const c = new THREE.PerspectiveCamera(22, W / HH, .1, 200), dir = new THREE.Vector3(.12, .3, 1).normalize(); g.updateMatrixWorld(true);
  /* 화면에 딱 맞게: 꼭짓점을 비춰 보고 거리와 가운데를 되풀이해 맞춤 */
  const V = []; g.traverse(m => { if (!m.isMesh || !m.visible || (m.material.type === 'MeshBasicMaterial' && m.material.opacity < .2)) return; const p = m.geometry.attributes.position, st = Math.max(1, Math.floor(p.count / 60)); for (let i = 0; i < p.count; i += st) V.push(new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld)) });
  const ct = new THREE.Vector3(0, 1.4, 0); let D = 16; for (let k = 0; k < 12; k++) { c.position.copy(ct).addScaledVector(dir, D); c.lookAt(ct); c.updateMatrixWorld(); let a = 9, b = -9, e = 9, h = -9; V.forEach(v => { const q = v.clone().project(c); a = Math.min(a, q.x); b = Math.max(b, q.x); e = Math.min(e, q.y); h = Math.max(h, q.y) }); const t = Math.tan(Math.PI * 11 / 180) * D; ct.x += (a + b) / 2 * t * W / HH * .9; ct.y += (e + h) / 2 * t * .9; D *= Math.max((b - a) / 2 / .93, (h - e) / 2 / .9) ** .9 }
  r.render(sc, c); return r.domElement.toDataURL() };
