/* 나만의 바다 3D — 바다 생물과 꾸밈. 모형은 모두 +x를 보고, 바닥에 사는 것은 바닥이 y=0, 헤엄치는 것은 몸 가운데가 원점 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { O1 } from './bodies1.js'; import { O2 } from './bodies2.js'; import { LOD } from './form.js'; import { NT, CAU, TRI, KIND } from './skinfx.js';
const O = { ...O1, ...O2 }, PI = Math.PI, G = (...a) => { const g = new THREE.Group(); a.length && g.add(...a); return g };
/* 여러 조각을 재료 몇 가지의 큰 덩어리로. uv에는 제 몸의 x 자리와 떼에서의 순서를 넣어 휘어짐에 씀 */
const VC = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .46, side: THREE.DoubleSide }), VF = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, flatShading: true, side: THREE.DoubleSide });
export function one(g, each) { const B = new Map(), o = new THREE.Group(); g.updateMatrixWorld(true); const inv = each && each.map(c => c.matrixWorld.clone().invert()); g.traverse(q => { if (!q.isMesh) return; const m = q.material, solo = m.transparent || m.emissiveIntensity >= .3, key = solo ? m : m.flatShading ? VF : VC; let e = q.geometry.clone().applyMatrix4(q.matrixWorld), n = e.attributes.position.count, own = 0; if (each) { let a = q; while (a.parent !== g) a = a.parent; own = each.indexOf(a) } if (!e.attributes.normal) e.computeVertexNormals(); const c = new Float32Array(n * 3), uv = new Float32Array(n * 2), P = e.attributes.position, v = new THREE.Vector3(), k = e.attributes.color; for (let i = 0; i < n; i++) { if (k && m.vertexColors) { c[i * 3] = k.getX(i); c[i * 3 + 1] = k.getY(i); c[i * 3 + 2] = k.getZ(i) } else { c[i * 3] = m.color.r; c[i * 3 + 1] = m.color.g; c[i * 3 + 2] = m.color.b } v.fromBufferAttribute(P, i); if (each) v.applyMatrix4(inv[own]); uv[i * 2] = v.x; uv[i * 2 + 1] = own * 1.7 } for (const a in e.attributes) if (!/^(position|normal)$/.test(a)) e.deleteAttribute(a); e.setAttribute('color', new THREE.BufferAttribute(c, 3)); e.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); if (!e.index) e.setIndex([...Array(n).keys()]); if (q.matrixWorld.determinant() < 0) e.setIndex([...e.index.array].reverse()); (B.get(key) || B.set(key, []).get(key)).push(e) }); B.forEach((L, m) => o.add(new THREE.Mesh(mergeGeometries(L), m))); return o }
/* id: [이름, 값(진주), 바다(0 어디나 · 1 연안 · 2 에메랄드 · 3 심해 · 4 북극), 움직임, 크기, 카드 높이, 설명] */
export const LIFE = {
  wakame: ['미역', 5, 1, 'weed', 1.3, .8, '바위에 붙어 햇빛으로 양분을 만들어요. 꽃이 피지 않는 바닷말이에요.'],
  clam: ['바지락', 5, 1, 'still', 0.95, .2, '갯벌 속에 살며 물을 걸러 작은 먹이를 먹어요.'],
  crab: ['게', 10, 1, 'crab', 1.15, .4, '다리가 10개예요. 앞의 두 개는 집게발이고, 주로 옆으로 걸어요.'],
  star: ['불가사리', 10, 1, 'still', 1.1, .1, '물고기가 아니에요. 뇌가 없고, 팔 아래의 작은 관 모양 발로 천천히 움직여요.'],
  seahorse: ['해마', 20, 1, 'sway', 1.15, .6, '물고기예요. 수컷이 배주머니에 알을 넣고 돌보다가 새끼를 내보내요.'],
  mack: ['고등어 떼', 30, 1, 'fish', 1.25, 0, '등은 푸르고 배는 하얘요. 떼를 지어 빠르게 헤엄쳐요.'],
  squid: ['오징어', 30, 1, 'squid', 1.3, 0, '다리가 10개예요. 물을 세게 내뿜어 뒤로도 빠르게 움직여요.'],
  octo: ['문어', 40, 1, 'octo', 1.35, .6, '다리가 8개, 심장이 3개예요. 몸의 색을 바꾸어 숨어요.'],
  dolphin: ['남방큰돌고래', 80, 1, 'whale', 1.5, 0, '우리나라에서는 제주 바다에 살아요. 물 위로 올라와 허파로 숨을 쉬어요.'],
  weed: ['잘피', 5, 2, 'weed', 1.35, .5, '바닷속에서 꽃을 피우고 씨앗을 맺는 식물이에요. 물고기들의 집이 돼요.'],
  coral: ['산호', 10, 2, 'still', 1.35, .5, '작은 동물이 많이 모여 이루어져요. 물이 너무 따뜻하면 하얗게 변해요.'],
  butter: ['나비고기 떼', 15, 2, 'fish', 1.25, 0, '납작한 몸으로 산호 사이를 잘 헤엄쳐 다녀요.'],
  clown: ['흰동가리와 말미잘', 20, 2, 'sway', 1.45, .7, '말미잘은 흰동가리를 지켜 주고, 흰동가리는 말미잘을 깨끗하게 해 줘요.'],
  jelly: ['해파리', 20, 2, 'jelly', 1.45, 0, '몸의 약 95%가 물이에요. 뇌도 심장도 뼈도 없어요.'],
  gclam: ['대왕조개', 25, 2, 'still', 1.2, .4, '세계에서 가장 큰 조개예요. 몸속에 사는 작은 조류에게서 양분을 얻어요.'],
  turtle: ['바다거북', 40, 2, 'turtle', 1.6, 0, '바다에서 살다가 알을 낳을 때 모래밭으로 올라와요.'],
  manta: ['쥐가오리', 60, 2, 'manta', 1.4, 0, '넓은 가슴지느러미를 날개처럼 움직이고, 플랑크톤을 걸러 먹어요.'],
  wshark: ['고래상어', 100, 2, 'big', 1.5, 0, '세계에서 가장 큰 물고기예요. 큰 입으로 플랑크톤을 걸러 먹어요.'],
  cucum: ['심해 해삼', 5, 3, 'crawl', 1.05, .3, '깊은 바다 바닥에 쌓인 양분을 먹으며 천천히 기어 다녀요.'],
  tubew: ['관벌레', 10, 3, 'still', 1.3, .7, '뜨거운 물이 솟는 곳 둘레에 살아요. 몸속 세균이 양분을 만들어 줘요.'],
  lantern: ['샛비늘치 떼', 15, 3, 'fish', 1.3, 0, '몸에서 빛이 나요. 낮에는 깊은 곳에, 밤에는 얕은 곳에 올라와요.'],
  djelly: ['심해 해파리', 20, 3, 'jelly', 1.4, 0, '어두운 바다에서는 붉은색이 검게 보여 눈에 잘 띄지 않아요.'],
  angler: ['심해 아귀', 30, 3, 'fish', 1.25, 0, '암컷은 머리에 달린 빛나는 낚싯대로 먹이를 꾀어요. 빛은 세균이 내요.'],
  dumbo: ['덤보 문어', 30, 3, 'dumbo', 1.3, 0, '귀처럼 생긴 지느러미를 펄럭이며 깊은 바다를 헤엄쳐요.'],
  gsquid: ['대왕오징어', 80, 3, 'squid', 1.15, 0, '몸길이가 10 m를 넘기도 해요. 눈이 아주 커서 어두운 곳에서도 잘 봐요.'],
  sperm: ['향고래', 100, 3, 'whale', 1.65, 0, '1000 m보다 깊이 잠수해 오징어를 잡아먹어요. 숨은 물 위에서 쉬어요.'],
  kelp: ['북극 다시마', 5, 4, 'weed', 1.4, .7, '차가운 바다에서도 자라요. 여러 바다 동물의 집과 먹이가 돼요.'],
  krill: ['크릴 떼', 10, 4, 'fish', 1.3, 0, '새우를 닮은 작은 동물이에요. 물고기와 고래의 중요한 먹이예요.'],
  cod: ['북극대구 떼', 15, 4, 'fish', 1.25, 0, '크릴 같은 작은 동물을 먹고, 물범과 고래의 먹이가 돼요.'],
  lion: ['사자갈기해파리', 30, 4, 'jelly', 1.2, 0, '차가운 바다에 사는 아주 큰 해파리예요. 긴 촉수가 사자 갈기를 닮았어요.'],
  seal: ['하프물범', 40, 4, 'whale', 1.35, 0, '새끼는 하얀 털로 덮여 있어 얼음 위에서 눈에 잘 띄지 않아요.'],
  walrus: ['바다코끼리', 60, 4, 'whale', 1.35, 0, '수염으로 바다 밑의 조개를 찾아 먹어요. 긴 것은 코가 아니라 송곳니예요.'],
  beluga: ['흰고래', 80, 4, 'whale', 1.5, 0, '어릴 때는 회색이다가 자라면서 하얘져요. 등지느러미가 없어요.'],
  narwhal: ['일각고래', 100, 4, 'whale', 1.4, 0, '뿔처럼 보이는 것은 길게 자란 이빨이에요. 주로 수컷에게 있어요.'],
  rockd: ['바위', 3, 0, 'still', 1.1, .4, ''], bubble: ['공기 방울', 5, 0, 'still', 1.1, .1, ''], arch: ['바위 문', 15, 0, 'still', 1.05, 1.4, ''], chest: ['보물 상자', 20, 0, 'still', 1.05, .5, ''], ship: ['가라앉은 배', 50, 0, 'still', 1.3, 1.2, '']
};
export const FLOOR = id => /weed|still|crab|octo|sway|crawl/.test(LIFE[id][3]);
export const SEAS = [null, ['연안', '바닷가 가까운 얕은 바다'], ['에메랄드빛 바다', '산호가 자라는 따뜻한 바다'], ['심해', '햇빛이 닿지 않는 깊은 바다'], ['북극 바다', '얼음 아래 차가운 바다']];
/* 몸이 살아 있는 것처럼 휘게: 재료마다 셰이더에 흔들림을 넣음 */
export const uT = { value: 0 }; const WM = new Map();
const WAVE = { fish: 'float k=smoothstep(.35,-1.1,uv.x/uL);transformed.z+=sin(uT*7.+uv.x*4./uL+ph)*.13*uL*k;', whale: 'float k=smoothstep(.3,-1.,uv.x/uL);transformed.y+=sin(uT*2.6+uv.x*1.6/uL+ph)*.22*uL*k*k;', big: 'float k=smoothstep(.4,-1.,uv.x/uL);transformed.z+=sin(uT*2.2+uv.x*2./uL+ph)*.2*uL*k;', weed: 'transformed.x+=sin(uT*1.3+transformed.y*1.6+ph)*.11*transformed.y*transformed.y;transformed.z+=cos(uT*1.1+transformed.y*1.4+ph)*.05*transformed.y*transformed.y;', sway: 'transformed.x+=sin(uT*1.4+transformed.y*2.+ph)*.06*transformed.y;', jelly: 'float pu=sin(uT*2.6+ph+min(0.,transformed.y)*2.4);float sk=1.+.13*pu*smoothstep(.45,-.1,transformed.y);transformed.xz*=sk;transformed.y+=.05*pu;transformed.x+=sin(uT*1.6+transformed.y*3.+ph)*.09*max(0.,-transformed.y);', octo: 'float rr=length(transformed.xz);transformed.y+=max(0.,sin(uT*2.+atan(transformed.z,transformed.x)*4.+ph))*.22*smoothstep(.3,.9,rr);transformed.y+=sin(uT*1.7+ph)*.03*transformed.y;', squid: 'float k=smoothstep(.2,1.4,uv.x/uL);transformed.y+=sin(uT*3.-uv.x*3./uL+ph)*.14*uL*k;transformed.z+=cos(uT*2.6-uv.x*2.6/uL+ph)*.1*uL*k;', manta: 'float w=abs(transformed.z);transformed.y+=sin(uT*2.2-w*1.2+ph)*.36*w*w*.7;', turtle: 'float w=smoothstep(.3,.75,abs(transformed.z));transformed.y+=sin(uT*2.4+ph)*.28*w;', dumbo: 'float w=smoothstep(.25,.7,abs(transformed.z))*step(.2,transformed.y);transformed.y+=sin(uT*4.+ph)*.22*w;transformed.xz*=1.+.1*sin(uT*2.+ph)*step(transformed.y,-.1);' };
const LEN = { mack: .42, butter: .38, lantern: .28, krill: .25, cod: .42, angler: .7, wshark: 1.75, dolphin: 1.05, sperm: 1.6, seal: 1, walrus: 1.15, beluga: 1.1, narwhal: 1.1, squid: .8, gsquid: 1.5 };
/* 물속 빛: 물결무늬 빛(uCa)이 등에 어른거리고, 가장자리에 물빛(uRim)이 돌고, 살결이 아주 조금 우둘투둘함(BUMP) */
export const uW = { ca: { value: .17 }, rim: { value: new THREE.Color(0x9fe4ff) }, dim: { value: 1 } };
export { CAU } from './skinfx.js';
/* o: kind 겉면 종류 · bump 우둘투둘한 정도 · fr 무늬 촘촘함 · cr·cs 바위를 덮은 색 둘 · sd 쌓인 모래 색 */
export function wet(n, wave = '', L = 1, o = {}) { const { bump = .5, fr = 2.6, kind = 'skin' } = o, tr = n.transparent, cr = { value: new THREE.Color(o.cr ?? 0x8a9a5a) }, cs = { value: new THREE.Color(o.cs ?? 0xb87a8a) }, sd = { value: new THREE.Color(o.sd ?? 0xcbb88e) }; n.onBeforeCompile = s => { Object.assign(s.uniforms, { uT, uCa: uW.ca, uRim: uW.rim, uDim: uW.dim, uN: { value: NT.value }, uCr: cr, uCs: cs, uSd: sd }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;varying vec3 vO,vWp,vNo;\n#define uL ' + L.toFixed(2)).replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vNo=normal;float ph=modelMatrix[3].z*.6+uv.y;\n' + wave).replace('#include <project_vertex>', '#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n#define FR ' + fr.toFixed(2) + '\nuniform float uT,uCa,uDim;uniform vec3 uRim,uCr,uCs,uSd;varying vec3 vO,vWp,vNo;' + CAU + TRI).replace('#include <color_fragment>', '#include <color_fragment>\nfloat hb=0.;vec3 nO=normalize(vNo+1e-6);' + (tr ? '' : '{' + KIND[kind] + '}')).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (tr ? '' : kind === 'rock' || kind === 'sand' ? 'roughnessFactor=1.;' : 'roughnessFactor=clamp(roughnessFactor*(1.25-.5*hb),.3,1.);')).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (tr ? '' : '{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;float hh=hb*' + (bump * .012).toFixed(4) + ';vec3 gd=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);float gl=length(gd),gm=abs(dt)*' + (kind === 'rock' ? '1.' : '1.3') + ';if(gl>gm)gd*=gm/gl;vec3 nn=abs(dt)*normal-gd;if(dot(nn,nn)>1e-12)normal=normalize(nn);}')).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{float up=inverseTransformDirection(normal,viewMatrix).y;float fz=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=uRim*fz*${tr ? '.5' : kind === 'sand' || kind === 'rock' ? '.1' : '.3'}*(.45+.55*max(0.,up+.4));${tr ? '' : `totalEmissiveRadiance+=diffuseColor.rgb*(.06+uCa*${kind === 'sand' ? '4.6' : '3.6'}*cau(vWp.xz+vWp.y*.35,uT)*smoothstep(-.1,.75,up));`}}`) }; n.customProgramCacheKey = () => [wave.length, wave.slice(0, 60), L.toFixed(2), bump, fr, kind, tr].join('_'); return n }
/* 생물마다 [종류, 우둘투둘함, 촘촘함] */
const BUMP = { rockd: ['rock', 6, 2.4], arch: ['rock', 6, 1.6], ship: ['wood', 1.8, .9], chest: ['wood', 1, 2.2], sperm: ['wrink', 1.3, .5], walrus: ['wrink', 1, .8], seal: ['hide', .5, 1.4], dolphin: ['hide', .35, 1], beluga: ['hide', .6, .8], narwhal: ['hide', .5, 1], wshark: ['grain', .35, 1.6], manta: ['hide', .4, .9], turtle: ['wrink', 1, 1.8], star: ['grain', 1.6, 1.5], crab: ['grain', 1, 1.3], octo: ['grain', 1.7, 1.1], dumbo: ['skin', .5, 1.4], cucum: ['grain', 1.1, 1.2], coral: ['polyp', .9, 1.3], gclam: ['wrink', 1.6, .8], clam: ['skin', .8, 2.4], angler: ['wrink', 1.4, 1.5], mack: ['scale', .22, 58], butter: ['scale', .3, 44], clown: ['skin', .3, 2.4], cod: ['scale', .22, 52], lantern: ['scale', .22, 60], tubew: ['skin', .9, 2.2], seahorse: ['grain', .8, 2.2], squid: ['grain', .35, 1.6], gsquid: ['grain', .5, 1.1] };
/* 둘레의 물빛이 비치는 것은 생물에게만(바닥·바위까지 하면 느려짐) */
export const envTo = (t, k) => { envTo.t = t; envTo.k = k; WM.forEach(m => { m.envMap = t; m.envMapIntensity = k }) };
function live(m, ty, L, id) { const k = m.uuid + ty + L + id; if (WM.has(k)) return WM.get(k); const b = BUMP[id] || ['skin', .35, 2.6], n = wet(m.clone(), WAVE[ty] || '', L, { kind: b[0], bump: b[1], fr: b[2] }); if (envTo.t) { n.envMap = envTo.t; n.envMapIntensity = envTo.k } WM.set(k, n); return n }
const DONE = {};
/* 떼는 한 마리씩 휨 */
const SCHOOL = /mack|butter|lantern|krill|cod/;
export function make(id, k = 0) { const v = id === 'coral' || id === 'rockd' ? k % 3 : 0, key = id + v; if (!DONE[key]) { const L = LIFE[id]; LOD.q = id === 'arch' ? .55 : SCHOOL.test(id) || id === 'star' ? .74 : 1; let g = O[id](v); LOD.q = 1; g = one(g, SCHOOL.test(id) ? g.children.slice() : 0); g.traverse(q => { if (q.isMesh) { q.material = live(q.material, L[3] === 'crawl' ? 'x' : L[3], LEN[id] || 1, id); q.castShadow = !q.material.transparent; q.receiveShadow = false; q.frustumCulled = false } }); DONE[key] = g } const o = G(DONE[key].clone()); o.children[0].scale.multiplyScalar(LIFE[id][4]); o.userData.id = id; return o }
