/* 사람 손님 14명(2026-12-25 선생님 요청 '동물이 아니라 사람으로, 아니면 선택하도록').
   동글동글한 장난감 인형: 큰 머리, 짧은 몸, 점 같은 눈, 작은 미소. 코·입술·이·눈썹·속눈썹·머리 가닥·주름·손가락은 '징그럽다'고 하셔서 넣지 않음.
   goods.js의 person(i)과 같은 틀(userData: body·legs·arms·head·bag·nm)이라 다른 3D 게임에서도 person 자리에 그대로 쓸 수 있음.
   짝수 번호 = 높은 목소리(tori: 아이·여자 어른), 홀수 번호 = 낮은 목소리(momo: 남자 어른) */
import * as THREE from 'three';
import { mat, mesh, rbox, cyl, canTex } from '../escape3d/core3d.js';
import { G, at, rot, star } from '../escape3d/kit.js';
import { pack } from '../escape3d/aqua_parts.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), dk = (c, k = .8) => new THREE.Color(c).multiplyScalar(k).getHex(), two = f => [-1, 1].flatMap(f), sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) };
/* 곱게 나누는 정도: 1 = 가게 놀이(손님 한 명을 크게 봄), 그보다 작으면 면을 줄임(여러 명이 한꺼번에 나오는 게임) */
let FINE = 1; const sg = (n, m = 6) => Math.max(m, Math.round(n * FINE));
const el = (r, c, x, y, z, a = 1, b = 1, d = 1, h = .85) => { const m = mesh(new THREE.SphereGeometry(r, ...(r * Math.max(a, b, d) < .07 ? [sg(16, 8), sg(12, 6)] : [sg(32, 14), sg(24, 10)])), c.isMaterial ? c : mat(c, h), x, y, z); m.scale.set(a, b, d); return m };
const tor = (R, r, c, x, y, z, arc = PI * 2) => mesh(new THREE.TorusGeometry(R, r, sg(10), sg(40, 18), arc), c.isMaterial ? c : mat(c, .8), x, y, z), tube = (P, r, c, n = 24) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), sg(n, 8), r, sg(8, 5)), c.isMaterial ? c : mat(c, .8));
const S1 = 0xffdcc0, S2 = 0xf8cba6, S3 = 0xe3b088, S4 = 0xb98058, BK = 0x3d322f, BR = 0x7a5238, GR = 0xd6d6da, WH = 0xf2f2f4;
/* k 키 · s 살빛 · h 머리 색 · st 머리 모양 · c 옷 색 · w 옷(dress·tee·over·shirt·hood·vest) · p 옷감(CLOTH) · b 바지 색 · x 머리 덧붙임 · d 옷 덧붙임(DECO) */
export const FOLK = [
  { nm: '아이', k: .92, s: S1, h: BK, st: 'twin', c: 0xf27a9a, w: 'dress', p: 'dots', x: ['bow'] },
  { nm: '아저씨', k: 1.1, s: S2, h: BK, st: 'short', c: 0x3b8fe0, w: 'shirt', p: 'check', b: 0x3a4a6a, x: ['glass'], d: ['pocket'] },
  { nm: '아주머니', k: 1.06, s: S1, h: BR, st: 'bob', c: 0xf2c230, w: 'shirt', p: 'knit', b: 0x6a5a8a, x: ['pin'] },
  { nm: '오빠', k: 1.02, s: S2, h: BR, st: 'spiky', c: 0x3da35d, w: 'hood', b: 0x3a4a6a, d: ['pouch'] },
  { nm: '할머니', k: .98, s: S1, h: GR, st: 'perm', c: 0xc25a6a, w: 'vest', p: 'flower', b: 0x5a4a5a, x: ['glass'] },
  { nm: '할아버지', k: 1.02, s: S2, h: WH, st: 'bald', c: 0x4f8f8f, w: 'vest', p: 'argyle', b: 0x5a4a3a, d: ['tie'], x: ['stache'] },
  { nm: '아이', k: .88, s: S3, h: BK, st: 'bun', c: 0x8a5bc9, w: 'over', b: 0x8a5bc9, x: ['pin'], d: ['heart'] },
  { nm: '요리사 아저씨', k: 1.1, s: S1, h: BK, st: 'short', c: 0xf4f4f6, w: 'shirt', b: 0x3a3a46, x: ['chef'], d: ['apron'] },
  { nm: '아이', k: .9, s: S1, h: BR, st: 'bob', c: 0x5ab46a, w: 'over', b: 0x4a78b8, x: ['band'], d: ['star'] },
  { nm: '운동하는 아저씨', k: 1.12, s: S4, h: BK, st: 'curl', c: 0xe5534b, w: 'tee', b: 0x2c3448, x: ['sweat'], d: ['run'] },
  { nm: '선생님', k: 1.07, s: S2, h: BK, st: 'pony', c: 0x4a78b8, w: 'shirt', b: 0x2c3448, x: ['glass'], d: ['tag'] },
  { nm: '집배원 아저씨', k: 1.09, s: S2, h: BK, st: 'under', c: 0xe8663d, w: 'shirt', b: 0x3a4a6a, x: ['cap'], d: ['mail'] },
  { nm: '언니', k: 1.02, s: S4, h: BK, st: 'puff', c: 0xf2b52a, w: 'dress', p: 'dots', x: ['band'] },
  { nm: '삼촌', k: 1.1, s: S1, h: BR, st: 'part', c: 0x5a9ad8, w: 'hood', p: 'line', b: 0x7a6248, d: ['pouch'] }
];
/* 이름(말 고르기·광부 고르기에서 서로 겹치지 않게) */
export const NAME = ['리본 아이', '아저씨', '이모', '소년', '할머니', '할아버지', '꽃핀 아이', '요리사', '별 아이', '운동선수', '선생님', '집배원', '소녀', '삼촌'];
/* 일하는 사람들: 영어 마을 가게 주인·심부름 부탁하는 아이, 맞춤법 빵집 주인 */
export const JOB = {
  baker: { nm: '제빵사', k: 1.05, s: S1, h: BR, st: 'bob', c: 0xffffff, w: 'shirt', b: 0x8a5a4a, x: ['chef'], d: ['apron'] },
  fruit: { nm: '과일 가게 주인', k: 1.1, s: S2, h: BK, st: 'short', c: 0x5ab46a, w: 'shirt', p: 'check', b: 0x3a4a6a, d: ['apron'] },
  florist: { nm: '꽃집 주인', k: 1.04, s: S2, h: BK, st: 'pony', c: 0xf48ab8, w: 'shirt', b: 0x5a7a5a, x: ['pin'], d: ['apron'] },
  paper: { nm: '문구점 주인', k: 1.05, s: S3, h: BK, st: 'bob', c: 0x7a6ac0, w: 'vest', p: 'knit', b: 0x3a3a56, x: ['glass'] },
  tailor: { nm: '옷 가게 주인', k: 1.04, s: S1, h: BR, st: 'bun', c: 0x2f9a90, w: 'dress', p: 'flower' },
  boy: { nm: '아이', k: .92, s: S2, h: BK, st: 'spiky', c: 0x4fc0c0, w: 'over', b: 0x3a6aa8, d: ['star'] }
};
/* 한복 차림(사자성어 두루마리·한자 서당). 번호마다 맡는 이야기가 있음(11 = 우공·새옹 할아버지, 12 = 갓 쓴 선비, 9 = 일하는 젊은이, 1 = 장사, 13 = 어린아이)
   w: chima(저고리 c + 치마 b) · jeogori(저고리 c + 바지 b) · dopo(긴 도포 c). g = 고름 색 */
export const HAN = [
  { nm: '아이', k: .92, s: S1, h: BK, st: 'braid', c: 0xf6dc7a, w: 'chima', b: 0xe5607a, g: 0xc9405a, x: ['pin'] },
  { nm: '장사', k: 1.16, s: S3, h: BK, st: 'knot', c: 0xd98a4a, w: 'jeogori', b: 0xf0e6d2, g: 0x9a5a2a },
  { nm: '아이', k: .9, s: S2, h: BK, st: 'braid', c: 0xf4a8b8, w: 'chima', b: 0x6a8ad0, g: 0xd0506a },
  { nm: '소년', k: 1, s: S1, h: BK, st: 'braid', c: 0x6ab08a, w: 'jeogori', b: 0xeadfca, g: 0x3a7a5a },
  { nm: '아주머니', k: 1.04, s: S2, h: BK, st: 'low', c: 0xf2efe4, w: 'chima', b: 0x4a8a8a, g: 0xb0486a },
  { nm: '소년', k: .94, s: S2, h: BK, st: 'braid', c: 0x6a9ae0, w: 'jeogori', b: 0xf2ead8, g: 0x3a5aa0 },
  { nm: '아이', k: .92, s: S1, h: BR, st: 'braid', c: 0xc8e0a0, w: 'chima', b: 0x9a6ac0, g: 0x6a4a9a, x: ['pin'] },
  { nm: '총각', k: 1.04, s: S2, h: BK, st: 'braid', c: 0x8fb8d8, w: 'jeogori', b: 0xe6dcc6, g: 0x4a6a9a },
  { nm: '아주머니', k: 1.02, s: S1, h: BR, st: 'low', c: 0xf6c27a, w: 'chima', b: 0x7a4a6a, g: 0x7a4a6a },
  { nm: '젊은이', k: 1.08, s: S3, h: BK, st: 'knot', c: 0xf2ebdc, w: 'jeogori', b: 0xd8c8a6, g: 0x8a6a4a },
  { nm: '아저씨', k: 1.08, s: S2, h: BK, st: 'knot', c: 0x9a8ac8, w: 'jeogori', b: 0xeae0cc, g: 0x5a4a8a },
  { nm: '할아버지', k: 1.02, s: S2, h: WH, st: 'knot', c: 0xe6e2d6, w: 'dopo', g: 0x7a8a9a, x: ['stache', 'beard'] },
  { nm: '선비', k: 1.08, s: S1, h: BK, st: 'short', c: 0x9cc4d8, w: 'dopo', g: 0x3a5a7a, x: ['gat'] },
  { nm: '아이', k: .84, s: S1, h: BK, st: 'short', c: 0xf2b0c0, w: 'jeogori', b: 0xa8d0e8, g: 0xd0506a }
];
export const MASTER = { nm: '훈장님', k: 1.08, s: S2, h: WH, st: 'under', c: 0xeef0ea, w: 'dopo', g: 0x3a4a6a, x: ['gat', 'stache', 'beard'] };
/* 안전모·모자를 따로 씌울 때: 솟은 머리와 모자를 뺀 차림 */
export const bare = f => ({ ...f, st: { bun: 'bob', puff: 'bob', curl: 'under', perm: 'bob', spiky: 'short', knot: 'under' }[f.st] || f.st, x: (f.x || []).filter(k => !['chef', 'cap', 'bow', 'band', 'sweat', 'gat', 'pin'].includes(k)) });
/* 옷감: 한 칸(256px)을 실제 크기 z마다 되풀이. 옅은 올이 보이고 무늬는 부드럽게 */
const TX = {}, css = c => '#' + new THREE.Color(c).getHexString(), wt = a => `rgba(255,255,255,${a})`, bk = a => `rgba(40,20,30,${a})`;
const dot = (x, a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill() }, weave = (x, n = 32, a = .05) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? wt(a) : bk(a); x.fillRect(i * 256 / n, j * 256 / n, 256 / n, 256 / n) } };
const CLOTH = {
  plain: [.2, x => weave(x, 24, .032)], denim: [.2, x => { x.lineWidth = 5; for (let i = -256; i < 512; i += 16) { x.strokeStyle = wt(.07); x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 256, 256); x.stroke() } }],
  dots: [.3, x => { weave(x, 24, .04); x.fillStyle = wt(.9); dot(x, 64, 64, 25); dot(x, 192, 192, 25) }],
  check: [.2, x => { x.fillStyle = wt(.24); x.fillRect(0, 0, 128, 256); x.fillRect(0, 0, 256, 128); weave(x, 32, .04) }],
  line: [.3, x => { weave(x, 24, .04); x.fillStyle = wt(.5); x.fillRect(0, 100, 256, 34) }],
  knit: [.2, x => { x.lineCap = 'round'; x.lineWidth = 15; for (let i = 0; i < 4; i++) for (let j = -1; j < 5; j++) { const a = i * 64 + 32, b = j * 56.9 + 8; x.strokeStyle = wt(.22); x.beginPath(); x.moveTo(a - 22, b); x.lineTo(a - 4, b + 32); x.stroke(); x.strokeStyle = bk(.09); x.beginPath(); x.moveTo(a + 22, b); x.lineTo(a + 4, b + 32); x.stroke() } }],
  argyle: [.34, x => { weave(x, 24, .04); const q = (a, b, f) => { x.fillStyle = f; x.beginPath(); x.moveTo(a, b - 116); x.lineTo(a + 58, b); x.lineTo(a, b + 116); x.lineTo(a - 58, b); x.fill() }; q(64, 128, wt(.3)); q(192, 128, bk(.12)); x.strokeStyle = 'rgba(255,240,205,.75)'; x.lineWidth = 5; x.setLineDash([12, 9]); [[0, 0, 256, 256], [256, 0, 0, 256]].forEach(l => { x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(l[2], l[3]); x.stroke() }) }],
  flower: [.3, x => { weave(x, 24, .04); [[64, 64], [192, 192]].forEach(([a, b]) => { x.fillStyle = 'rgba(255,232,236,.95)'; for (let i = 0; i < 5; i++) dot(x, a + 19 * Math.sin(i * 1.257), b - 19 * Math.cos(i * 1.257), 14); x.fillStyle = '#ffd05a'; dot(x, a, b, 11) }) }]
};
const cloth = (k, c, w, h) => { const [z, fn] = CLOTH[k], a = Math.max(1, Math.round(w / z)), b = h / z, key = [k, c, a, b]; return TX[key] || (TX[key] = (() => { const t = canTex(256, 256, x => { x.fillStyle = css(c); x.fillRect(0, 0, 256, 256); fn(x) }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return new THREE.MeshStandardMaterial({ map: t, roughness: .88 }) })()) };
/* 머리카락에 부드러운 윤기 띠 한 줄 */
const gloss = c => TX['g' + c] || (TX['g' + c] = (() => { const t = canTex(16, 256, (x, w, h) => { x.fillStyle = css(c); x.fillRect(0, 0, w, h); const g = x.createLinearGradient(0, h, 0, 0); [[.2, 0], [.36, .17], [.44, .17], [.6, 0]].forEach(q => g.addColorStop(q[0], wt(q[1]))); x.fillStyle = g; x.fillRect(0, 0, w, h) }); return new THREE.MeshStandardMaterial({ map: t, roughness: .7 }) })());
const soft = (c, h = .85) => { const m = mat(c, h); m.emissive = new THREE.Color(c).multiplyScalar(.16); m.emissiveIntensity = 1; return m }; /* 살빛은 스스로 조금 밝아 그늘이 칙칙하지 않음 */
/* 매끈한 면: fn(u, v) → [x, y, z, 무늬의 세로 자리]. open이면 양끝을 잇지 않음 */
function skin(nu, nv, fn, M, open, keep) {
  nu = sg(nu, 6); if (!keep) nv = sg(nv, 8);
  const P = [], T = [], I = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = fn(i / nu, j / nv); P.push(q[0], q[1], q[2]); T.push(i / nu, q[3] ?? j / nv) }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1; I.push(a, b, c, b, c + 1, c) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals();
  const n = g.attributes.normal, v = V(0, 0, 0); if (!open) for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu; v.set(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z) } return mesh(g, M);
}
/* 머리통: 반지름 .5, 옆으로 살짝 넓은 공. 앞은 +z */
const HX = 1.06, HY = .93, HZ = .97, face = (x, y, l = 0) => V(x, y, HZ * Math.sqrt(.25 - (x / HX) ** 2 - (y / HY) ** 2) + l);
/* 머리카락: 머리를 감싸는 매끈한 한 겹. edge(a) = 옆 각도 a에서 머리카락이 끝나는 곳(정수리에서 내려온 각도) */
const shell = (edge, M, puff = 0, fl = 0) => skin(96, 34, (u, v) => { const a = (.5 - u) * 2 * PI, e = edge(a), k = Math.min(1, v / .86), t = .002 + e * k - (v > .86 ? .02 * (v - .86) / .14 : 0), b = puff * Math.sin(a * 4) * Math.cos(t * 5.2) * sst(.1, .7, t), R = v > .86 ? (.545 + b + fl * sst(1.5, 2.3, e)) - .1 * ((v - .86) / .14) ** 1.5 : .548 + b + fl * sst(1.5, 2.3, t), z = v > .72 && v <= .86 ? .012 * Math.sin((v - .72) / .14 * PI) : 0; return [Math.sin(a) * Math.sin(t) * (R + z) * HX, Math.cos(t) * (R + z) * HY, Math.cos(a) * Math.sin(t) * (R + z) * HZ] }, M);
function hair(st, c) {
  const M = mat(c, .72), L = gloss(c), b = (r, x, y, z, a = 1, d = 1, e = 1) => el(r, M, x, y, z, a, d, e), line = (f, s = 1.52, k = 2.12) => a => { const q = Math.abs(a); return f(a) * (1 - sst(.72, 1.15, q)) + (s + (k - s) * sst(1.6, 2.4, q)) * sst(.72, 1.15, q) };
  const bang = line(a => 1.2 - .05 * a * a, 1.5), swoop = line(a => 1.09 - .15 * Math.sin(a * 1.5)), up = line(a => 1.04 - .04 * a * a, 1.45);
  return {
    short: () => [shell(bang, L)], under: () => [shell(up, L)], part: () => [shell(swoop, L)],
    spiky: () => [shell(bang, L), ...[-1, 0, 1].map(i => { const q = b(.1, i * .11, .53 - Math.abs(i) * .03, .04, .72, 1.35, .72); q.rotation.z = -i * .5; return q })],
    bob: () => [shell(line(() => 1.2, 2.28, 2.28), L, 0, .035)],
    twin: () => [shell(bang, L), ...two(s => [el(.05, 0xf0566a, s * .6, .06, .0), ...two(k => { const q = el(.075, 0xf0566a, s * .6 + k * .035, .06 + k * .065, .0, .75, 1, .6); q.rotation.z = -k * .4 - s * .2; return q }), (() => { const q = b(.17, s * .7, -.08, -.06, .82, 1.25, .82); q.rotation.z = s * .3; return q })()])],
    pony: () => [shell(swoop, L), rot(tor(.075, .035, 0x5a8fe0, 0, .19, -.57), PI / 2 - .5), (() => { const q = b(.18, 0, .04, -.68, .85, 1.35, .8); q.rotation.x = .25; return q })()],
    bun: () => [shell(bang, L), rot(tor(.13, .04, 0xffc545, 0, .49, -.06), PI / 2), b(.19, 0, .6, -.06, 1, .9, 1)],
    puff: () => [shell(up, L), ...two(s => b(.23, s * .42, .46, -.08))],
    curl: () => [shell(up, L, .022), b(.2, 0, .42, .12, 1.5, .8, 1.2), ...two(s => b(.17, s * .27, .37, .1))],
    perm: () => [shell(up, L, .022), b(.2, 0, .44, .1, 1.4, .8, 1.2), ...two(s => [b(.18, s * .28, .38, .08), b(.17, s * .47, .16, .02), b(.16, s * .53, -.07, -.04)])],
    braid: () => [shell(swoop, L), ...[0, 1, 2].map(i => b(.105 - i * .012, 0, -.2 - i * .15, -.54 - i * .015, 1, 1, .8)), ...two(s => { const q = el(.075, 0xd8455a, s * .06, -.62, -.58, 1.1, .8, .5); q.rotation.z = s * .5; return q }), el(.04, 0xb83248, 0, -.61, -.56)],
    knot: () => [shell(up, L), b(.1, 0, .53, 0, 1, 1.15, 1), rot(tor(.085, .025, 0x8a5a3a, 0, .49, 0), PI / 2)],
    low: () => [shell(swoop, L), b(.17, 0, -.2, -.55, 1.2, .85, .8), (() => { const q = mesh(cyl(.02, .02, .5, 10), mat(0xe0b050, .4, .3), 0, -.2, -.6); q.rotation.z = PI / 2; return q })()],
    bald: () => two(s => [b(.15, s * .5, .04, -.06, .62, 1, 1), b(.13, s * .47, -.02, -.22, .7, .95, 1)])
  }[st]();
}
const EXTRA = {
  glass: () => [...two(s => { const p = face(s * .19, -.05, .045), q = tor(.1, .011, 0x5a6478, p.x, p.y, p.z); q.rotation.y = s * .3; return [q, tube([V(s * .285, -.04, .47), V(s * .4, -.035, .37), V(s * .5, -.03, .2), V(s * .545, -.03, .04)], .009, 0x5a6478)] }).flat(), tube([V(-.09, -.04, .53), V(0, -.025, .545), V(.09, -.04, .53)], .01, 0x5a6478)],
  pin: f => { const g = flower(.034, f.w === 'over' ? 0xffd05a : 0xff8fa8, f.w === 'over' ? 0xffffff : 0xfff0a0); g.position.set(.36, .27, .38); g.rotation.set(-.55, .75, 0); return [g] },
  /* 머리띠·땀 밴드: 따로 만든 고리를 얹으면 떠 보임(2026-12-25 선생님). 머리 겉면을 그대로 따라가며 반쯤 묻히게 */
  sweat: () => { const N = 40, P = [...Array(N)].map((_, i) => { const a = (i / N - .5) * PI * 2, y = .19 + .02 * Math.cos(a), r = .495 + .068 * sst(.42, .74, Math.abs(a)), q = Math.sqrt(r * r - (y / HY) ** 2); return V(Math.sin(a) * q * HX, y, Math.cos(a) * q * HZ) }); return [mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, true), sg(72, 40), .034, sg(10), true), mat(0xffffff, .85))] },
  bow: () => [...two(s => { const q = el(.1, 0xf0566a, s * .1, .54, .13, 1.15, .8, .55), t = el(.07, 0xd9455a, s * .07, .485, .19, .55, 1.1, .35); q.rotation.z = s * .25; t.rotation.set(-.7, 0, s * .5); return [q, t] }).flat(), el(.048, 0xd9455a, 0, .535, .17)],
  band: f => { const pf = f.st === 'puff', z = pf ? .13 : .1, A = pf ? 1.32 : 1.62, n = 28, P = [...Array(n + 1)].map((_, i) => { const a = (i / n - .5) * 2 * A, e = Math.abs(a) / A, r = .55 - .05 * sst(.86, 1, e), q = Math.sqrt(r * r - (z / HZ) ** 2); return V(Math.sin(a) * q * HX, Math.cos(a) * q * HY, z) }); return [tube(P, .034, f.w === 'dress' ? 0xf0566a : 0xffd05a, 48)] },
  stache: f => two(s => { const p = face(s * .055, -.14, .008), q = el(.062, f.h, p.x, p.y, p.z, 1.2, .55, .5); q.rotation.z = -s * .22; return q }),
  beard: f => [(() => { const q = el(.1, f.h, 0, -.365, .305, 1.1, 1.3, .7); q.rotation.x = .42; return q })()],
  gat: () => { const g = G(mesh(cyl(.92, .92, .022, 40), mat(0x23232c, .6), 0, .3, 0), mesh(cyl(.43, .53, .42, 32), mat(0x2a2a34, .6), 0, .51, 0), rot(tor(.528, .02, 0x4a4a5a, 0, .325, 0), PI / 2)); g.rotation.x = -.07; /* 갓끈: 뺨을 따라 내려와 턱 밑에서 매듭으로 이어짐(끊긴 끈은 이상해 보임) */
    const n = 30, z = .2, P = [...Array(n + 1)].map((_, i) => { const a = .95 + (PI - .95) * 2 * i / n, e = Math.min(a, 2 * PI - a), r = .565 - .05 * sst(1.35, 1.9, e), q = Math.sqrt(r * r - (z / HZ) ** 2); return V(Math.sin(a) * q * HX, Math.cos(a) * q * HY, z) }), y = P[n / 2].y;
    return [g, tube(P, .012, 0x23232c, 48), el(.03, 0x23232c, 0, y - .005, z + .015), ...two(s => { const q = el(.05, 0x23232c, s * .055, y - .012, z + .02, 1.1, .5, .4); q.rotation.z = -s * .25; return q }), ...two(s => tube([V(s * .012, y - .01, z + .02), V(s * .03, y - .08, z + .075), V(s * .035, y - .17, z + .09)], .01, 0x23232c, 10))] },
  chef: () => [rot(tor(.385, .022, 0xf0ece6, 0, .39, 0), PI / 2), rot(tor(.4, .022, 0xf0ece6, 0, .61, 0), PI / 2), mesh(cyl(.4, .38, .24, 36), mat(0xffffff, .85), 0, .5, 0), ...two(s => el(.25, 0xffffff, s * .2, .72, 0)), el(.3, 0xffffff, 0, .78, 0)],
  cap: f => [(() => { const q = mesh(new THREE.SphereGeometry(.565, 40, 20, 0, PI * 2, 0, PI * .5), mat(f.c, .8), 0, .1, 0); q.scale.set(HX, .86, HZ); return q })(), (() => { const q = el(.34, dk(f.c, .88), 0, .15, .42, 1, .1, .85); q.rotation.x = .12; return q })(), el(.04, dk(f.c, .88), 0, .588, 0, 1, .6, 1), rot(tor(.553, .018, dk(f.c, .88), 0, .12, 0), PI / 2), (() => { const g = G(mesh(rbox(.2, .14, .03, .02), mat(0xffffff, .8)), tube([V(-.08, .05, .018), V(0, -.012, .022), V(.08, .05, .018)], .007, dk(f.c, .8))); g.position.set(0, .31, .505); g.rotation.x = -.42; return g })()]
};
/* 꽃 한 송이(앞은 +z) */
function flower(r, c, k = 0xffd05a) { return G(...[0, 1, 2, 3, 4].map(i => el(r, c, Math.sin(i * 1.257) * r * 1.25, Math.cos(i * 1.257) * r * 1.25, 0, 1, 1, .5)), el(r * .75, k, 0, 0, r * .35, 1, 1, .6)) }
/* 눈만 따로 묶음: 깜박일 때 위아래로 접힘 */
const eyesH = f => two(s => { const p = face(s * .19, -.05), W = f.k < .95 ? .049 : .044, e = G(el(1, 0x2e2522, 0, 0, 0, W, W * (f.ey ? .22 : 1.3), .016, .35), el(W * (f.ey ? .01 : .36), 0xffffff, W * .25, W * .5, .013, 1, 1, .4)); e.position.set(p.x, 0, p.z); e.rotation.set(.08, s * .38, 0); return e });
/* 말 그림(_build/words/pic3d)만 쓰는 표정: mo 입꼬리(음수면 시무룩) · o 벌린 입 크기 · ey 감은 눈 · br 눈썹 기울기. 없으면 예전 그대로 */
const moodH = f => [...(f.o ? [(() => { const p = face(0, -.165, .001); return el(f.o, 0x9a3a36, p.x, p.y, p.z, 1, 1.05, .25) })()] : []), ...(f.br ? two(s => { const p = face(s * .19, .085, .004), q = mesh(rbox(.11, .022, .02, .009), mat(f.h === 0xffffff ? 0x9a9a9a : 0x3a2c26, .9), p.x, p.y, p.z); q.rotation.set(-.2, s * .38, s * f.br); return q }) : [])];
const faceH = f => { const pink = new THREE.Color(f.s).lerp(new THREE.Color(0xff7f7f), .42).getHex(); return [el(.5, soft(f.s), 0, 0, 0, HX, HY, HZ), ...(f.st === 'bob' ? [] : two(s => el(.075, soft(f.s), s * .525, -.06, 0, .6, 1, .8))), ...two(s => { const p = face(s * .315, -.155, -.004), q = el(.058, soft(pink), p.x, p.y, p.z, 1.15, .72, .16); q.rotation.set(.35, s * .75, 0); return q }), ...(f.st === 'bald' ? [] : [tube([-.05, -.027, 0, .027, .05].map(x => face(x, -.15 - (f.mo ?? .026) * (1 - (x / .05) ** 2), .002)), .0085, f.s === S4 ? 0x5a2a20 : 0xa04a42), ...two(s => { const p = face(s * .05, -.15, .002); return el(.0085, f.s === S4 ? 0x5a2a20 : 0xa04a42, p.x, p.y, p.z) })])] };
let SEQ = 0;
export function human(i) {
  const f = typeof i === 'object' ? i : FOLK[i % FOLK.length], X = f.x || [], han = ['chima', 'jeogori', 'dopo'].includes(f.w), long = f.w === 'chima' || f.w === 'dopo', g = new THREE.Group(), body = new THREE.Group(), c = f.c, chef = X.includes('chef'), dress = f.w === 'dress' || long, over = f.w === 'over', kid = f.k < .95, tee = f.b === 0x8a5bc9 ? 0xd6bcf4 : 0xa6d2f0, P = f.p || 'plain', m = over ? cloth('line', tee, 2, .75) : cloth(P, c, 2.1, .75), mArm = over ? cloth('line', tee, .68, .75) : cloth(P, c, .68, .75), rib = mat(chef ? 0xe6e6ee : dk(over ? tee : c, .86), .9), pants = f.b || 0x4a5a7a, sk = soft(f.s), half = f.w === 'tee' || over || f.w === 'dress'; g.add(body);
  /* 몸통: 달걀처럼 매끈하게 */
  const sp = new THREE.SplineCurve((long ? [[0, .27], [.42, .27], [.5, .31], [.485, .5], [.41, .8], [.325, 1.05], [.262, 1.2], [.17, 1.36], [0, 1.4]] : dress ? [[0, .42], [.4, .42], [.47, .46], [.42, .62], [.335, .9], [.27, 1.18], [.17, 1.36], [0, 1.4]] : [[0, .47], [.16, .475], [.27, .52], [.318, .62], [.325, .78], [.308, .96], [.262, 1.18], [.17, 1.36], [0, 1.4]]).map(q => new THREE.Vector2(...q))), Z = .92, tab = sp.getPoints(120), base = y => (tab.find((q, k) => k > 30 && q.y >= y) || tab[120]).x, rad = y => base(y) + (dress || over ? 0 : .016), on = (x, y, l = 0) => V(x, y, (dress ? Z : Z - .1 * (1 - sst(.56, .84, y))) * Math.sqrt(Math.max(0, rad(y) ** 2 - x * x)) + l);
  const thin = y => dress ? Z : .45 + .47 * sst(.6, .8, y), wide = y => Z - .1 * (1 - sst(.56, .84, y)), lathe = (Y, R, M, zf = thin) => skin(56, Y.length - 1, (u, v) => { const k = Math.round(v * (Y.length - 1)), a = (.5 - u) * 2 * PI; return [Math.sin(a) * R[k], Y[k], Math.cos(a) * R[k] * zf(Y[k]), Y[k] / .75] }, M, 0, 1), pm = cloth('denim', pants, 1, .75), pl = dk(pants, 1.22), all = [...tab].reverse().filter((_, k) => k % (FINE < .8 ? 4 : 2) === 0);
  const torso = lathe(all.map(q => q.y), all.map(q => Math.max(0, q.x)), f.w === 'chima' ? cloth('plain', f.b, 2.6, .9) : dress || over ? m : pm);
  /* 윗옷은 바지 위에 살짝 덮이고 끝이 둥글게 말림. 멜빵바지는 거꾸로 바지가 윗옷을 덮음 */
  const shirt = () => { const U = all.filter(q => q.y >= .7), H = U.at(-1), Y = [...U.map(q => q.y), .685, .672, .668, .676], R = [...U.map(q => Math.max(0, q.x + .016)), H.x + .018, H.x + .013, H.x + .004, H.x - .02]; return lathe(Y, R, m, wide) };
  const bibs = () => { const U = all.filter(q => q.y <= .78 && q.y >= .66), T = U[0], H = U.at(-1), Y = [.772, .784, .784, ...U.map(q => q.y), .645, .635, .64], R = [T.x - .02, T.x + .002, T.x + .012, ...U.map(q => q.x + .014), H.x + .012, H.x + .004, H.x - .02]; return lathe(Y, R, pm, wide) };
  const ring = (y, r, col) => { const q = rot(tor(rad(y), r, col, 0, y, 0), PI / 2); q.scale.y = Z; return q }, btn = (L, col, x = 0) => L.map(y => { const p = on(x, y, .002); return el(.026, col, p.x, p.y, p.z, 1, 1, .5) }), collar = col => two(s => { const p = on(s * .085, 1.225, .012), q = el(.085, col, p.x, p.y, p.z, 1, .5, .3); q.rotation.set(-.35, s * .3, -s * .42); return q });
  /* 몸에 붙는 도톰한 천 조각(주머니·앞치마): 가운데 cx, 반너비 w(t), 높이 y0~y1 */
  const patch = (cx, w, y0, y1, M, l = .016) => skin(20, 14, (u, v) => { const hw = typeof w === 'function' ? w(v) : w, e = Math.min(1, Math.min(u, 1 - u) * 9) * Math.min(1, Math.min(v, 1 - v) * 8), p = on(cx + hw * (1 - 2 * u), y1 + (y0 - y1) * v, l * Math.sqrt(e) - .006); return [p.x, p.y, p.z] }, M.isMaterial ? M : mat(M, .88), 1);
  const run = (P, r, col, l = .004) => tube(P.map(q => on(q[0], q[1], l)), r, col), put = (o, x, y, l = 0) => { const p = on(x, y, l); o.position.copy(p); o.rotation.y = Math.atan2(x, p.z); o.rotation.x = -.12; return o };
  const ribbon = (col, k = 1) => G(...two(s => { const q = el(.06 * k, col, s * .058 * k, 0, 0, 1.1, .75, .5), t = el(.045 * k, dk(col, .9), s * .035 * k, -.07 * k, -.01, .5, 1.3, .35); q.rotation.z = s * .22; t.rotation.z = s * .4; return [q, t] }).flat(), el(.028 * k, dk(col, .88), 0, 0, .02));
  const DECO = {
    pocket: () => [patch(.14, .062, .97, 1.09, dk(c, .93), .02), run([[.08, 1.085], [.14, 1.088], [.2, 1.085]], .008, rib), run([[.12, 1.06], [.12, 1.12]], .009, 0xf0566a, .022)],
    pouch: () => [patch(0, v => .13 + .07 * sst(.1, .75, v), .74, .92, rib, .024)],
    tie: () => [put(ribbon(0xc25a4a, .95), 0, 1.2, .035)],
    apron: () => [patch(0, v => .245 * (1 - .28 * sst(.72, 1, v) ** 2), .69, .9, 0xf6d9a8, .024), patch(0, .085, .755, .84, 0xeec88c, .036), run([[-.31, .895], [-.2, .9], [0, .902], [.2, .9], [.31, .895]], .017, 0xe5a860, .012)],
    run: () => [rot((() => { const q = tor(.185, .028, 0xffffff, 0, 1.315, 0); q.scale.y = Z; return q })(), PI / 2)],
    tag: () => [...two(s => run([[s * .1, 1.2], [s * .06, 1.06], [s * .02, .97]], .008, 0xffc545, .014)), put(G(mesh(rbox(.13, .15, .024, .02), mat(0xffffff, .7)), mesh(rbox(.13, .04, .028, .012), mat(0xffc545, .8), 0, .05, 0), ...[-.005, -.035].map(y => mesh(rbox(.08, .012, .028, .004), mat(0xb8c0cc, .8), 0, y, 0))), 0, .89, .03)],
    mail: () => [...[1, -1].map(k => { const q = tube([[-.2, 1.24], [-.1, 1.1], [.02, .96], [.13, .84]].map(a => { const p = on(...a, .012); return k > 0 ? p : V(p.x, p.y, -p.z) }), .02, 0x8a5a3a); return q }), put(G(mesh(rbox(.27, .2, .1, .03), mat(0x9a6844, .85)), mesh(rbox(.28, .11, .115, .03), mat(0x7e5236, .85), 0, .055, 0), el(.02, 0xffd05a, 0, .005, .06, 1, 1, .6), (() => { const q = mesh(rbox(.17, .11, .02, .008), mat(0xffffff, .8), .02, .12, -.01); q.rotation.z = -.14; return q })()), .15, .77, .055)],
    heart: () => [put(flower(.032, 0xffffff), 0, .87, .075)], star: () => [put(star(.06, 0xffd05a, .016), 0, .87, .062)]
  };
  /* 한복: 짧은 저고리, 흰 동정, 길게 늘어지는 고름, 도포 띠 */
  const top = () => { const U = all.filter(q => q.y >= .98), H = U.at(-1), Y = [...U.map(q => q.y), .965, .95, .955], R = [...U.map(q => Math.max(0, q.x + .02)), H.x + .034, H.x + .024, H.x - .02]; return lathe(Y, R, m, () => Z) };
  /* 깃 사이로 보이는 목은 살빛 */
  const git = () => [skin(12, 10, (u, v) => { const y = 1.07 + .28 * v, p = on(-.006 + (1 - 2 * u) * .175 * Math.min(1, v * 1.22), y, f.w === 'jeogori' ? .012 : f.w === 'chima' ? .03 : .01); return [p.x, p.y, p.z] }, (() => { const q = soft(f.s).clone(); q.side = THREE.DoubleSide; return q })(), 1), tube([on(.165, 1.3, .0), on(.1, 1.19, .03), on(0, 1.07, .035), on(-.09, 1, .034)], .026, 0xffffff), tube([on(-.165, 1.3, .0), on(-.1, 1.19, .026), on(-.02, 1.09, .026)], .026, 0xffffff)];
  const goreum = (y = 1.02) => { const st = (x0, x1, l, w) => patchS(x0, x1, y, y - l, w), patchS = (x0, x1, a, b, w) => skin(6, 12, (u, v) => { const x = x0 + (x1 - x0) * v + (u - .5) * w, yy = a + (b - a) * v, p = on(x, yy, .04 + .012 * Math.sin(v * PI) + .01 * Math.sin(u * PI)); return [p.x, p.y, p.z] }, (() => { const q = mat(f.g, .85).clone(); q.side = THREE.DoubleSide; return q })(), 1); return [st(-.07, -.03, .36, .07), st(-.1, -.14, .28, .07), (() => { const p = on(-.09, y, .05), q = el(.05, f.g, p.x + .06, p.y + .01, p.z, 1.5, .6, .5); q.rotation.z = .2; return q })(), (() => { const p = on(-.09, y, .055); return el(.032, dk(f.g, .88), p.x, p.y, p.z, 1, 1, .7) })()] };
  const low = () => over ? bibs() : shirt();
  const trim = {
    dress: () => [...collar(0xffffff), ...btn([1.05, 1.14], 0xffffff), ring(.93, .024, kid ? 0xf0566a : 0xe5604a), put(ribbon(kid ? 0xf0566a : 0xe5604a), 0, .93, .03), (() => { const q = ribbon(kid ? 0xf0566a : 0xe5604a, 1.9); q.position.set(0, .95, -on(0, .93, .04).z); q.rotation.y = PI; return q })(), ring(.52, .009, 0xffffff), ...[...Array(28)].map((_, k) => { const a = k * PI / 14; return el(.05, 0xffffff, Math.sin(a) * .452, .45, Math.cos(a) * .452 * Z, 1, .8, 1) })], tee: () => [low(), ring(.72, .007, rib), at(star(.1, 0xffffff, .02), 0, .97, on(0, .92, -.004).z)],
    over: () => [low(), (() => { const p = on(0, .84, .006), q = mesh(rbox(.36, .32, .08, .04), mat(pants, .85), 0, p.y, p.z); q.rotation.x = -.13; return q })(), ...two(s => tube([on(s * .14, .98, .012), on(s * .15, 1.12, .012), on(s * .14, 1.24, .008)], .03, pants)), ...two(s => { const p = on(s * .14, .97, .042); return el(.028, 0xffd05a, p.x, p.y, p.z, 1, 1, .5) }), (() => { const q = mesh(rbox(.2, .14, .03, .02), mat(pl, .85)); return put(q, 0, .86, .046) })(), ...two(s => patch(s * .2, .05, .68, .76, pl, .03))],
    shirt: () => [low(), ...collar(chef ? 0xf0566a : 0xffffff), ...(chef ? [...btn([.99, 1.1], 0x5a6478, -.07), ...btn([.99, 1.1], 0x5a6478, .07)] : [...btn([.84, .97, 1.1], 0xffffff), ...two(s => run([[s * .045, .7], [s * .045, .85], [s * .045, 1], [s * .042, 1.17]], .005, rib))]), ring(.695, .007, rib)],
    hood: () => [low(), rot(tor(.2, .075, rib, 0, 1.27, 0), PI / 2 - .12), (() => { const q = el(.2, rib, 0, 1.17, -.25, 1.1, .8, .5); q.rotation.x = .3; return q })(), ring(.705, .024, rib), ...two(s => el(.02, 0xffffff, s * .075, 1.015, on(s * .075, 1.015, .012).z)), ...two(s => tube([on(s * .07, 1.17, .012), on(s * .075, 1.02, .01)], .012, 0xffffff))],
    chima: () => [top(), ...git(), ...goreum(), ring(.33, .014, dk(f.b, .85))],
    jeogori: () => [shirt(), ...git(), ...goreum(.98), ring(.7, .012, dk(c, .9))],
    dopo: () => [...git(), ...goreum(1.02), (() => { const q = ring(.93, .018, f.g); return q })(), ...[-.02, .05].map((x, k) => tube([on(x, .93, .022), on(x + .01, .74, .028), on(x + .015, .6 - k * .05, .03)], .012, f.g)), ...[-.005, .065].map((x, k) => { const p = on(x, .56 - k * .05, .035); return el(.032, f.g, p.x, p.y, p.z, .7, 1.7, .7) }), ring(.33, .014, dk(c, .85))],
    vest: () => [low(), ...collar(0xfff4e0), ...btn([.84, .97, 1.1], 0xfff4e0), ring(.7, .02, rib), run([[0, .7], [0, .85], [0, 1], [0, 1.17]], .006, rib, 0), ...two(s => [patch(s * .17, .065, .745, .845, rib, .016), run([[s * .17 - .06, .845], [s * .17, .847], [s * .17 + .06, .845]], .01, 0xfff4e0, .008)]).flat()]
  }[f.w](), deco = (f.d || []).flatMap(k => DECO[k]());
  /* 짧은 팔다리와 동그란 손발 */
  const limb = (a, b, h, M) => { const q = skin(28, 18, (u, v) => { const t = v * PI, r = b + (a - b) * (1 - v), w = (.5 - u) * 2 * PI, y = v < .5 ? Math.cos(t) * a : -h + Math.cos(t) * b; return [Math.sin(w) * Math.sin(t) * (v < .5 ? a : b), y, Math.cos(w) * Math.sin(t) * (v < .5 ? a : b), y / .75] }, M); return q }, hoop = (R, r, col, y, z = 1) => { const q = rot(tor(R, r, col, 0, y, 0), PI / 2); q.scale.y = z; return q };
  const arms = [-1, 1].map(s => at(G(pack(G(half ? limb(.075, .07, .3, sk) : limb(.105, .1, .27, mArm), ...(half ? [limb(.112, .108, .1, mArm), hoop(.104, .014, dress ? 0xffffff : rib, -.14), ...(f.w === 'tee' ? [hoop(.07, .02, 0xffffff, -.285)] : [])] : [hoop(.094, .021, han ? (f.w === 'dopo' ? dk(c, .9) : f.g) : f.w === 'vest' ? 0xfff4e0 : f.w === 'hood' || chef ? rib : 0xffffff, -.305)]), el(.092, sk, 0, -.37, 0)))), s * .285, 1.17, 0));
  /* 신발: 굽과 끈. 치마는 접은 양말과 끈 구두, 바지는 접은 단 */
  const sport = kid || f.w === 'hood' || f.w === 'tee', sc = han ? (f.w === 'chima' ? 0xe5607a : f.w === 'dopo' ? 0x4a4650 : 0xb08a58) : dress ? (kid ? 0xf0566a : 0xe5604a) : sport ? (over ? 0xffffff : f.w === 'tee' ? 0xf0566a : 0xf4f4f6) : 0x7a5a48;
  const shoe = s => [el(.135, sc, 0, -.485, .045, .95, .66, 1.28), el(.14, dress ? dk(sc, .8) : sport ? (over ? pants : 0xffffff) : 0x5a4034, 0, -.548, .045, .93, .21, 1.24), ...(han && !dress ? [hoop(.125, .03, 0xffffff, -.385, 1.13)] : dress ? [limb(.1, .098, .1, mat(0xffffff, .9)).translateY(-.32), hoop(.098, .018, 0xffffff, -.335), ...(han ? [] : [tube([V(-.1, -.47, .1), V(-.055, -.41, .11), V(0, -.395, .112), V(.055, -.41, .11), V(.1, -.47, .1)], .014, dk(sc, .85)), el(.02, 0xffd05a, s * .085, -.44, .118)])] : [hoop(.122, .021, kid ? pl : dk(pants, .86), -.372, 1.13), ...(sport ? [[.158, -.415, .55], [.19, -.437, .85]].map(([z, y, a]) => { const q = el(.045, over ? pants : f.w === 'tee' ? 0xffffff : c, 0, y, z, 1, .2, .24); q.rotation.x = a; return q }) : []), ...(f.w === 'tee' ? [tube([V(s * .168, .02, 0), V(s * .158, -.12, 0), V(s * .142, -.25, 0), V(s * .13, -.34, 0)], .013, 0xffffff)] : [])])];
  /* 다리: 위는 엉덩이 너비와 같고 아래로 갈수록 살짝 가늘어져 한 줄로 이어짐. 두 바지통은 가운데 솔기 한 줄로 만남(사이로 몸통이 볼록 나오면 안 됨: thin) */
  const legs = [-1, 1].map(s => { const L = dress ? limb(.1, .09, .36, sk) : limb(.174, .122, .35, pm); if (!dress) { const q = L.geometry.attributes.position, pw = (v, r) => { const t = Math.min(1, Math.abs(v) / r); return Math.sign(v) * r * t ** .72 }; for (let k = 0; k < q.count; k++) { const y = q.getY(k), up = sst(-.36, .05, y), R = Math.max(1e-4, Math.hypot(q.getX(k), q.getZ(k))); q.setZ(k, (q.getZ(k) + (pw(q.getZ(k), R) - q.getZ(k)) * up) * (1.12 + .3 * up)) } L.geometry.computeVertexNormals() } return at(G(pack(G(L, ...shoe(s)))), s * (dress ? .15 : .146), .59, 0) });
  const eyes = G(pack(G(...eyesH(f)))), head = G(pack(G(...faceH(f), ...moodH(f), ...hair(f.st, f.h), ...X.flatMap(x => EXTRA[x](f)))), eyes), hs = kid ? 1.3 : 1.2; eyes.position.y = -.05; head.scale.setScalar(hs); head.position.y = 1.27 + hs * .43;
  body.add(...legs, ...arms, pack(G(torso, ...trim, ...deco)), head); arms.forEach((a, j) => a.rotation.z = (j ? 1 : -1) * .42);
  const bag = G(mesh(rbox(.42, .46, .24, .05), mat(0xe8b878, .9), 0, -.32, 0), tor(.11, .02, 0xa8703a, 0, -.08, 0), at(star(.09, c, .02), 0, -.32, .12)); bag.position.set(0, -.36, .1); bag.rotation.z = -.42; bag.visible = false; arms[1].add(bag);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.52, 32), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .14, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.y = .02; g.add(sh);
  g.userData = { body, legs, arms, head, bag, eyes, nm: f.nm, ph: typeof i === 'object' ? (SEQ = (SEQ + 1.3) % 3.7) : i * 1.7 }; g.traverse(q => { if (q.isMesh && q !== sh) q.castShadow = true });
  const o = new THREE.Group(); g.scale.setScalar(.7 + .4 * f.k); /* 아이도 계산대 위로 몸이 보이게 키 차이를 줄임 */ o.add(g); o.userData = g.userData; return o; /* 게임이 크기를 바꿔도 키 차이가 남도록 한 겹 더 감쌈 */
}
/* 3~4초마다 눈을 깜박임. 동물 손님에게는 아무 일도 하지 않음 */
export function blink(p, t) { const e = p && p.userData.eyes; if (!e) return; const k = (t + p.userData.ph) % 3.7; e.scale.y = k < .16 ? Math.max(.12, Math.abs(k - .08) / .08) : 1 }
/* 다른 게임에서 쓰는 사람: 화면에 그려질 때마다 스스로 눈을 깜박이므로 게임 쪽에서 따로 부를 것이 없음. i = 번호(FOLK) 또는 차림(JOB.baker · HAN[3] · bare(…)) */
const CALM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches;
export function person(i, fine = .6) { FINE = fine; const p = human(i); FINE = 1; if (!CALM) p.userData.eyes.traverse(q => { if (q.isMesh) q.onBeforeRender = () => blink(p, performance.now() / 1000) }); return p }
