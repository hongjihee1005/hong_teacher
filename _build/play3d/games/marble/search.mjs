/* 단계마다 풀리는 배치(sol)를 찾고 지나가는 길에 반짝돌 두 개를 놓아 levels.json을 만듦: node search.mjs (약 1분, 일꾼 넷) */
import fs from 'fs'; import { Worker, isMainThread, workerData, parentPort } from 'worker_threads';
const H = new URL('.', import.meta.url).pathname, SIM = new Function(fs.readFileSync(H + 'data.js', 'utf8').split('var LEVELS')[0] + ';return SIM')();
const L = [
 { n: '첫 구슬', s: [2, 8.2], g: [8.4, 2], p: { long: 2 }, tip: '길을 기울이면 구슬이 낮은 쪽으로 굴러가요.' },
 { n: '벽을 넘어서', s: [2, 8.2], g: [10, 1.6], w: [[6, 0, 6, 4]], p: { long: 2, short: 1 }, tip: '벽보다 높은 곳에서 길을 이어 봐요.' },
 { n: '통통 용수철', s: [3, 8.2], g: [9, 5], w: [[6.4, 0, 6.4, 3.6]], p: { spring: 1, short: 1 }, tip: '용수철은 바라보는 쪽으로 구슬을 튕겨요.' },
 { n: '되돌아오는 길', s: [2, 8.2], g: [2, 1.4], w: [[0, 4.8, 4.6, 4.8]], p: { long: 2, curve: 2 }, tip: '굽은 길은 구슬이 가는 쪽을 바꿔 줘요.' },
 { n: '바람을 타고', s: [2, 8.2], g: [10.4, 5.6], w: [[5, 0, 5, 3.4]], p: { long: 1, fan: 2 }, tip: '선풍기 앞을 지나면 바람이 구슬을 밀어요.' },
 { n: '도미노 출발', s: [1.6, 8.2], g: [10.8, 1.4], w: [[7.6, 2.6, 7.6, 9]], p: { domino: 1, long: 2 }, tip: '도미노가 다 쓰러지면 끝에 있는 구슬이 굴러가요.' },
 { n: '좁은 틈', s: [2, 8.2], g: [10.2, 2], w: [[6, 0, 6, 3.6], [6, 5.2, 6, 9]], p: { long: 2, short: 2 }, tip: '틈의 높이를 먼저 보고 길을 놓아요.' },
 { n: '높은 종', s: [2, 5.4], g: [9.4, 7.4], w: [[5.4, 0, 5.4, 2.4]], p: { spring: 2, long: 1, fan: 1 }, tip: '용수철을 기울이면 옆으로 멀리 뛰어요.' },
 { n: '지붕 아래', s: [6, 8.3], g: [6, 1.4], w: [[3.8, 3.4, 8.2, 3.4]], p: { long: 2, curve: 1, short: 1 }, tip: '지붕을 돌아 아래로 들어가는 길을 찾아요.' },
 { n: '계단 내려가기', s: [1.4, 8.2], g: [1.6, 1.2], w: [[0, 6, 7.4, 6], [3.6, 3.4, 12, 3.4]], p: { long: 2, short: 1, curve: 2, fan: 1 }, tip: '한 층씩 나누어 생각해요. 먼저 오른쪽으로, 그다음 왼쪽으로.' },
 { n: '두 번째 구슬', s: [10.6, 8.2], g: [1.6, 2], w: [[5, 3, 5, 9]], p: { domino: 1, long: 2, short: 1, spring: 1 }, tip: '도미노는 뒤집어서 왼쪽으로 쓰러지게 할 수 있어요.' },
 { n: '위대한 발명', s: [1.4, 8.2], g: [10.8, 7], w: [[4.4, 3.2, 4.4, 9], [8.6, 0, 8.6, 5]], p: { long: 2, short: 1, curve: 1, spring: 2, fan: 2, domino: 1 }, tip: '아래로 지나간 뒤 다시 위로 올라가야 해요.' }];
const run = (l, p) => { const w = SIM.make(l, p), tr = []; let i = 0; while (!w.done) { w.step(); if (i++ % 12 === 0) { const b = w.balls[w.balls.length - 1]; tr.push([b.x, b.y]) } } return { w, tr } };
if (isMainThread) {
  const old = fs.existsSync(H + 'levels.json') ? JSON.parse(fs.readFileSync(H + 'levels.json')) : [], out = [], q = L.map((_, i) => i);
  await Promise.all([0, 1, 2, 3].map(async k => { while (q.length) { const i = q.shift(); out[i] = await new Promise(ok => { const w = new Worker(new URL(import.meta.url), { workerData: i }); w.on('message', ok); w.on('error', e => { console.log(i, e); ok(null) }) }); console.log(i + 1, L[i].n, out[i] ? JSON.stringify(out[i].sol) : '못 찾음') } }));
  if (out.every(Boolean)) { fs.writeFileSync(H + 'levels.json', JSON.stringify(out)); console.log('저장') } else console.log('빠진 단계 있음 — 저장하지 않음');
} else {
  const l = L[workerData]; let sd = workerData * 977 + 5; const r = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296 }, end = Date.now() + 16000;
  const kinds = Object.entries(l.p).flatMap(([k, n]) => Array(n).fill(k)), half = v => Math.round(v * 2) / 2;
  const rp = k => ({ k, x: half(.5 + r() * 11), y: half(.5 + r() * 7.5), a: k === 'domino' ? 0 : SIM.PART[k].st * Math.floor(r() * 360 / SIM.PART[k].st) * 1, f: k === 'domino' && r() < .5 ? 1 : 0 });
  const nice = p => { if (p.k === 'long' || p.k === 'short') { p.a = ((p.a + 90) % 180 + 180) % 180 - 90; if (Math.abs(p.a) > 60) p.a = Math.sign(p.a) * 30 } if (p.k === 'spring') { p.a = ((p.a + 180) % 360) - 180; if (Math.abs(p.a) > 60) p.a = Math.sign(p.a) * 30 } return p };
  const bad = P => { for (const p of P) { if (Math.hypot(p.x - l.s[0], p.y - l.s[1]) < .9 || Math.hypot(p.x - l.g[0], p.y - l.g[1]) < 1) return 1; for (const q of P) if (p !== q && Math.hypot(p.x - q.x, p.y - q.y) < 1) return 1; const lo = SIM.segs(p); for (const s of lo) if (Math.min(s.x1, s.x2) < 0 || Math.max(s.x1, s.x2) > 12 || Math.min(s.y1, s.y2) < 0) return 1 } return 0 };
  const score = P => { if (bad(P)) return 99; const { w } = run(l, P); return w.done === 1 ? 0 : w.best };
  let ans = null, sc = 0; if (run(l, []).w.done === 1) throw Error('빈 판으로 풀림');
  while (Date.now() < end && !ans) { let P = kinds.map(k => nice(rp(k))), b = score(P); for (let i = 0; i < 500 && b > 0; i++) { const Q = P.map(p => ({ ...p })), j = Math.floor(r() * Q.length); if (r() < .3) Q[j] = nice(rp(Q[j].k)); else { Q[j].x = Math.max(.5, Math.min(11.5, Q[j].x + half(r() * 3 - 1.5))); Q[j].y = Math.max(.5, Math.min(8, Q[j].y + half(r() * 3 - 1.5))); if (Q[j].k !== 'domino') Q[j].a += SIM.PART[Q[j].k].st * (Math.floor(r() * 3) - 1); nice(Q[j]) } const c = score(Q); if (c <= b + (r() < .05 ? .4 : 0)) { P = Q; b = c } } if (b === 0) ans = P }
  if (ans) { /* 안 쓰는 부품 빼기 */ for (let i = ans.length - 1; i >= 0; i--) { const Q = ans.filter((_, j) => j !== i); if (run(l, Q).w.done === 1) ans = Q }
    const { tr } = run(l, ans), ok = t => [l.s, l.g].every(q => Math.hypot(q[0] - t[0], q[1] - t[1]) > 1.3) && t[0] > .4 && t[0] < 11.6 && t[1] > .5 && t[1] < 8.6, c = tr.filter(ok), g = [c[Math.floor(c.length * .3)], c[Math.floor(c.length * .75)]].map(t => t.map(v => +v.toFixed(2)));
    if (Math.hypot(g[0][0] - g[1][0], g[0][1] - g[1][1]) < 1.2) { let far = c.reduce((a, t) => Math.hypot(t[0] - g[0][0], t[1] - g[0][1]) > Math.hypot(a[0] - g[0][0], a[1] - g[0][1]) ? t : a, c[0]); g[1] = far.map(v => +v.toFixed(2)) }
    const o = { ...l, gems: g, sol: ans }; if (run(o, ans).w.gems.join() !== '1,1') throw Error('반짝돌'); parentPort.postMessage(o) } else parentPort.postMessage(null)
}
