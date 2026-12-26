/* 몸과 기관 모형. 실제 사람의 몸을 바탕으로 만든 해부 모형(BodyParts3D 3.0)을 anat.py로 줄여 anat.bin에 담은 것. 보는 사람 오른쪽이 몸의 왼쪽(심장이 조금 치우친 쪽)
   BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan */
import * as THREE from 'three';
import { inflateSync } from 'three/examples/jsm/libs/fflate.module.js';
import BIN from './anat.bin';
const G = (...a) => { const g = new THREE.Group(); a.length && g.add(...a); return g }, V = p => new THREE.Vector3(...p), C = c => new THREE.Color(c);
/* anat.bin 풀기: 이름마다 자리(gp)·오목볼록(c)·힘줄(t)·면(gi). 자리와 면은 그 모형을 처음 만들 때 풂 */
const PARTS = (() => { const b = inflateSync(BIN), d = new DataView(b.buffer, b.byteOffset), n = d.getUint16(0, true), L = {}, H = []; let o = 2; for (let i = 0; i < n; i++) { let k = ''; for (let j = 0; j < 8; j++) { const c = b[o + j]; if (c) k += String.fromCharCode(c) } H.push({ k, v: d.getUint32(o + 8, true), f: d.getUint32(o + 12, true), a: [0, 1, 2].map(j => d.getFloat32(o + 16 + j * 4, true)), s: [0, 1, 2].map(j => d.getFloat32(o + 28 + j * 4, true)) }); o += 40 }
  H.forEach(h => { const m = h.v * 3, o0 = o; h.gp = () => { const o = o0, P = new Float32Array(m); for (let j = 0; j < 3; j++) { let q = 0; for (let i = 0; i < h.v; i++) { const x = j * h.v + i, z = b[o + x] | b[o + m + x] << 8; q += z >> 1 ^ -(z & 1); P[i * 3 + j] = h.a[j] + q / 4095 * h.s[j] } } return P }; o += m * 2 });
  'ct'.split('').forEach(w => H.forEach(h => { h[w] = b.subarray(o, o + h.v); o += h.v })); H.forEach(h => { const m = h.f * 3, o0 = o; h.gi = () => { const o = o0, I = new Uint16Array(m); let hi = -1; for (let i = 0; i < m; i++) { const v = hi + 1 - (b[o + i] | b[o + m + i] << 8); I[i] = v; if (v > hi) hi = v } return I }; o += m * 2; L[h.k] = h }); return L })();
/* 이름의 겉면. base = 고유색, deep = 주름·골의 색, ten = 힘줄색 */
function geo(k, base, deep, ten) { const h = PARTS[k], g = new THREE.BufferGeometry(), c = new Float32Array(h.v * 3), A = C(deep), B = C(base), T = C(ten || 0xf0e2cf), q = new THREE.Color(); for (let i = 0; i < h.v; i++) { const u = h.c[i] / 15; q.copy(A).lerp(B, Math.min(1, u * 1.75)); if (u > .55) q.lerp(W, (u - .55) * .28); if (h.t[i]) q.lerp(T, h.t[i] / 15 * .85); c[i * 3] = q.r; c[i * 3 + 1] = q.g; c[i * 3 + 2] = q.b } g.setAttribute('position', new THREE.BufferAttribute(h.gp(), 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(new THREE.BufferAttribute(h.gi(), 1)); g.computeVertexNormals(); return g }
const W = C(0xffffff);
/* 살결: 겉면의 잔무늬와 근육의 결을 셰이더로 넣음. bump = 잔무늬 크기, fib = 근육 결 */
const NOISE = 'float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}';
function mat(r, freq = 0, amp = 0, fib = 0) { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: r, vertexColors: true }); if (freq || fib) { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 oP;').replace('#include <begin_vertex>', '#include <begin_vertex>\noP=position;'); const f = fib ? 'float nz(vec3 p){float s=sign(p.x),a=abs(p.x)>2.25?.27:.06;vec3 q=vec3(p.x+s*a*p.y,p.y,p.z);return ns(q*vec3(17.,1.1,17.))*.7+ns(q*vec3(38.,2.,38.))*.3;}' : `float nz(vec3 p){return ns(p*${freq.toFixed(1)})*.65+ns(p*${(freq * 2.3).toFixed(1)})*.35;}`; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 oP;\n' + NOISE + f).replace('#include <color_fragment>', `#include <color_fragment>\nfloat n0=nz(oP);diffuseColor.rgb*=${fib ? '.8+.36*n0' : '.93+.14*n0'};`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),R1=cross(b,normal),R2=cross(normal,a);float dt=dot(a,R1);vec3 gr=sign(dt)*(dFdx(n0)*R1+dFdy(n0)*R2);normal=normalize(abs(dt)*normal-${amp.toFixed(3)}*gr);}`) }; m.customProgramCacheKey = () => [freq, amp, fib].join() } return m }
const ms = (k, m, base, deep, ten) => new THREE.Mesh(geo(k, base, deep, ten), m);
const tube = (P, r, c, m) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(V)), 90, r, 10), n = g.attributes.position.count, q = C(c), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) q.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return new THREE.Mesh(g, m) };
/* 가운데를 중심으로 부풀 수 있게 껍데기로 쌈 */
const pivot = (x, y, z, ...L) => { const q = G(...L), g = G(q); q.position.set(-x, -y, -z); g.position.set(x, y, z); return g };
/* 몸의 겉: 속이 비치는 살갗 */
export function human() { const g = geo('skin', 0xffffff, 0xffffff); g.deleteAttribute('color'); const d = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true })), r = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: C(0xd98a6a) }, w: { value: C(0xfbe3d3) } }, vertexShader: 'varying vec3 n,v;varying float y;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);y=position.y;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 c,w;varying vec3 n,v;varying float y;void main(){vec3 N=normalize(n);float f=clamp(dot(N,normalize(v)),0.,1.),e=pow(1.-f,1.5),k=.5+.5*dot(N,normalize(vec3(-.5,.65,.55)));float s=pow(max(dot(N,normalize(vec3(-.45,.6,.75))),0.),30.);vec3 q=mix(w,c,clamp(e*.95+(1.-k)*.45,0.,1.));gl_FragColor=vec4(mix(q,vec3(1.),s*.6),(.05+.8*e+.14*(1.-k)*smoothstep(10.4,11.4,y)+.1*s)*smoothstep(-4.2,-.6,y));\n#include <colorspace_fragment>\n}' })); d.renderOrder = 5; r.renderOrder = 6; return G(d, r) }
const RED = 0xc8242c, BLU = 0x3d62a8;
/* 팔다리로 이어지는 큰 혈관(원본에 없어 근육 겉을 따라 그림). s = 몸의 왼쪽 1, 오른쪽 -1 */
const LIMB = { a: [[1.18, 10.32, .02], [1.8, 10.1, .16], [2.2, 9.55, .25], [2.4, 9, .02], [2.45, 8.5, .06], [2.5, 8, .1], [2.58, 7.5, .08], [2.7, 7, .02], [2.86, 6.5, -.1], [3.06, 6, -.08], [3.3, 5.5, .08], [3.48, 4.8, .14], [3.6, 4, .3], [3.66, 3.3, .4], [3.72, 2.6, .58], [3.76, 2.1, .64]], v: [[1.24, 10.22, .15], [1.95, 9.98, .24], [2.5, 9.55, .28], [2.82, 9, .07], [2.9, 8.4, .1], [2.95, 7.8, .1], [3.04, 7.2, .02], [3.14, 6.6, -.16], [3.34, 6, -.04], [3.56, 5.3, .1], [3.66, 4.5, .2], [3.72, 3.8, .24], [3.86, 3, .36], [3.98, 2.3, .56]], la: [[.77, 2.88, .77], [.92, 2.3, .74], [1, 1.5, .68], [.98, .5, .62], [.9, -.6, .62], [.8, -1.8, .44], [.72, -3, .02], [.7, -4.2, -.2]], lv: [[.6, 2.88, .7], [.66, 2.2, .72], [.66, 1.3, .62], [.6, .2, .52], [.54, -1, .42], [.5, -2.2, .16], [.5, -3.4, -.2]] };
const side = f => [-1, 1].flatMap(f), lm = (k, s) => LIMB[k].map(p => [p[0] * s, p[1], p[2]]);
const O = {
  뇌: m => G(ms('cere', m('a', .5, 9, .03), 0xf0b9a8, 0xb4605c), ms('cbl', m('a'), 0xe2a08e, 0x9c4c48), ms('stem', m('a'), 0xf2d6bc, 0xc9987c)),
  기관: m => G(ms('trach', m('a', .45), 0xe6eef0, 0x7f9fae), ms('thy', m('a'), 0xe4ecec, 0xa2b8bc)),
  식도: m => G(ms('eso', m('a', .4, 8, .03), 0xd98f7c, 0xa45a4c)),
  폐: m => { const q = k => ms(k, m('a', .5, 7, .05), 0xeaa59c, 0xb4605e); return G(pivot(-1.1, 8.8, 0, q('lur'), q('lmr'), q('llr')), pivot(1.1, 8.8, 0, q('lul'), q('lll'))) },
  심장: m => G(pivot(.35, 8.6, .3, ms('heart', m('a', .32, 6, .03), 0xb8323a, 0x74181f), ms('cora', m('b', .3), 0xe0483f, 0xb02a28), ms('corv', m('b'), 0x4a6cae, 0x33508a), ms('pa', m('b'), 0x5277b8, 0x34528e), ms('pv', m('b'), 0xcf4a48, 0x9c2c30), ms('svc', m('b'), BLU, 0x2c4a86))),
  간: m => G(ms('liver', m('a', .3, 5, .02), 0x9c3f33, 0x64231d), ms('gb', m('b', .28), 0x7a9a48, 0x4c6a2c)),
  위: m => G(ms('sto', m('a', .33, 6, .04), 0xe08c7a, 0xa85048)),
  콩팥: m => G(ms('kid', m('a', .28, 6, .02), 0x9c3a34, 0x642020), ms('adr', m('b', .5), 0xe8bc62, 0xb88838), ms('ure', m('b'), 0xeccb7c, 0xc09a48)),
  작은창자: m => G(...['duo', 'jej', 'ile'].map(k => ms(k, m('a', .32, 7, .04), k === 'duo' ? 0xe49a80 : 0xeeab94, 0xb5605a))),
  큰창자: m => G(ms('col', m('a', .36, 6, .04), 0xc98270, 0x86403c), ms('tae', m('a'), 0xe6b8a0, 0xc08a78)),
  방광: m => G(ms('bla', m('a', .3, 6, .03), 0xecc26a, 0xb88a3c)),
  근육: m => G(ms('marm', m('a', .42, 0, .05, 1), 0xbc4038, 0x7c1f1f, 0xf3e6d2), ms('mleg', m('a'), 0xbc4038, 0x7c1f1f, 0xf3e6d2)),
  몸통: m => G(ms('mtor', m('a', .42, 0, .05, 1), 0xbc4038, 0x7c1f1f, 0xf3e6d2)),
  뼈: m => { const b = m('a', .55, 9, .03), c = m('b', .4); return G(...['skull', 'teeth', 'spine', 'ribs', 'ster', 'hip', 'bone_l'].map(k => ms(k, b, k === 'teeth' ? 0xfbf8ee : 0xf0e4c6, 0xb89a6c)), ms('cart', c, 0xdfe8e6, 0x9fb4b4), ms('disk', c, 0xcfdcdc, 0x92a8aa)) },
  혈관: m => { const r = m('a', .32), b = m('b', .32); return G(ms('aorta', r, RED, 0x8c141c), ms('art', r, RED, 0x8c141c), ms('vein', b, BLU, 0x27407a), ...side(s => [tube(lm('a', s), .058, RED, r), tube(lm('v', s), .058, BLU, b), tube(lm('la', s), .09, RED, r), tube(lm('lv', s), .09, BLU, b)])) },
  /* 놀이에서 묻지 않는 이웃 기관(지라·이자) */
  곁: m => G(ms('spl', m('a', .35), 0x8a3448, 0x56202e), ms('panc', m('a'), 0xe6b878, 0xb0824c)),
};
const SOFT = { 뇌: 0xe8a898, 기관: 0xc4d8de, 폐: 0xe09a92, 심장: 0xb02c34, 간: 0x8e382e, 콩팥: 0x8e342e, 방광: 0xe2b45c, 뼈: 0xe6d8b8, 혈관: 0xa02a40, 곁: 0x9a5a50, 근육: 0xa83430, 몸통: 0xa83430 };
export const ON = Object.keys(O);
/* 물을 때만 보이는 것: 처음 물을 때 만듦(여는 시간을 줄이려고). 몸통 = 근육을 물을 때 함께 보이는 가슴·배 근육 */
const LATE = ['뼈', '몸통'];
/* 기관마다 재질을 따로 두어 빛나게·흐리게 할 수 있음 */
export function organs() { const g = new THREE.Group(), L = {}; const put = k => { const D = {}, o = O[k]((id, ...a) => { if (!D[id]) { const m = D[id] = mat(...(a.length ? a : [.4])); m.emissive = C(SOFT[k] || 0xd08672); m.emissiveIntensity = .1 } return D[id] }); o.traverse(q => { q.castShadow = q.receiveShadow = q.isMesh }); o.userData.M = Object.values(D); o.userData.k = k; g.add(o); L[k] = o }; ON.forEach(k => LATE.includes(k) || put(k));
  /* on: 또렷하게 보일 기관들. 없으면 모두 */ g.userData.glow = on => ON.forEach(k => { const y = !on || (k === '몸통' ? on.length === 1 && on[0] === '근육' : on.includes(k)), late = LATE.includes(k); if (!L[k]) { if (!on || !y) return; put(k) } const o = L[k]; o.visible = late ? !!on && y : k === '혈관' && on ? y || on.includes('심장') && on.length === 1 : true; o.userData.M.forEach(m => { m.transparent = !y; m.opacity = y ? 1 : .1; m.depthWrite = y; m.emissiveIntensity = on && y ? .2 : .1; m.needsUpdate = true }); o.traverse(q => { if (q.isMesh) { q.castShadow = y; q.renderOrder = y ? 0 : 1 } }) }); g.userData.L = L; return g }
/* 심장이 뛰고 폐가 부풂 */
export const alive = (L, t) => { const b = Math.pow(Math.max(0, Math.sin(t * 6.4)), 6) * .05, a = Math.sin(t * 1.5) * .02; L.심장.children[0].scale.setScalar(1 + b); L.폐.children.forEach(c => c.scale.set(1 + a, 1 + a * .6, 1 + a)) };
