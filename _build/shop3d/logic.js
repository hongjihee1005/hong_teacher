/* 우리 마을 가게 놀이: 가게·물건과 손님(문제) 만들기. 화면과 떨어져 있어 test.mjs로 따로 검사함 */
import { deep } from './deep.js';
import { words } from './mid.js';
import { acts } from './acts.js';
export const SHOPS = {
  fruit: { nm: '과일 가게', c: 0xe5534b, goods: { apple: ['사과', '개'], tang: ['귤', '개'], banana: ['바나나', '송이'], pear: ['배', '개'], berry: ['딸기', '개'], melon: ['수박', '통'], grape: ['포도', '송이'], peach: ['복숭아', '개'] } },
  bread: { nm: '빵집', c: 0xf0a33a, goods: { toast: ['식빵', '개'], donut: ['도넛', '개'], cup: ['컵케이크', '개'], cookie: ['쿠키', '개'], baguette: ['바게트', '개'], cream: ['크림빵', '개'], cake: ['조각 케이크', '개'], lolly: ['막대 사탕', '개'] } },
  paper: { nm: '문구점', c: 0x3b8fe0, goods: { pencil: ['연필', '자루'], eraser: ['지우개', '개'], book: ['공책', '권'], glue: ['풀', '개'], ruler: ['자', '개'], crayon: ['색연필', '자루'], scissors: ['가위', '개'], tape: ['테이프', '개'] } },
  toy: { nm: '장난감 가게', c: 0x8a5bc9, goods: { teddy: ['곰 인형', '개'], giraffe: ['기린 인형', '개'], robo: ['로봇', '개'], rocket: ['로켓', '개'], block: ['블록', '개'], ball: ['공', '개'], duck: ['오리', '개'], top: ['팽이', '개'] } }
};
export const jong = w => { const c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 ? c % 28 : 0 };
export const jo = (w, a, b) => w + (jong(w) ? a : b);
export const won = n => n.toLocaleString('en-US').replace(/,/g, n >= 10000 ? ',' : '') + '원';
const N = n => n >= 10000 ? n.toLocaleString('en-US') : String(n);
export const kg = g => { const k = Math.floor(g / 1000), r = g % 1000; return [k ? k + ' kg' : '', r ? r + ' g' : ''].filter(Boolean).join(' ') };
export const dec = n => String(Math.round(n * 100) / 100);
/* 큰 돈부터 나누어 냄 */
export const COINS = [10, 50, 100, 500, 1000, 5000, 10000];
export function split(n, use = COINS) { const o = []; [...use].sort((a, b) => b - a).forEach(c => { while (n >= c) { o.push(c); n -= c } }); if (n) throw Error('나눌 수 없는 돈 ' + n); return o }

export function maker(rand = Math.random) {
  const R = (a, b) => a + Math.floor(rand() * (b - a + 1)), pick = a => a[R(0, a.length - 1)];
  const some = (a, n) => { a = [...a]; const o = []; while (n--) o.push(a.splice(R(0, a.length - 1), 1)[0]); return o };
  /* 가게 문을 열 때 한 번 정하는 값표 */
  function prices(g, s) {
    const ids = Object.keys(SHOPS[s].goods), P = {}; if (g === 1) return P;
    const pool = g === 2 ? [100, 200, 200, 300, 300, 400, 400, 500] : null, used = {};
    ids.forEach(i => { let p; do p = g === 2 ? pool[R(0, 7)] : g === 3 ? R(12, 64) * 10 : R(25, 95) * 10; while (g > 2 && (used[p] || p % 100 === 0)); used[p] = 1; P[i] = p }); if (g === 2 && new Set(Object.values(P)).size < 4) return prices(g, s); return P;
  }
  const up = (a, b) => { const o = []; let x = a; for (const st of [100, 1000, 10000]) { const y = Math.min(b, Math.ceil(x / st) * st); if (y > x) { o.push(`${N(y - x)}원을 더하면 ${N(y)}원`); x = y } } if (x < b) o.push(`${N(b - x)}원을 더하면 ${N(b)}원`); return `물건값 ${N(a)}원에 ` + o.join(', ') + '이 돼요. 더한 돈을 모두 내주면 돼요.' };
  function customer(g, s, n, P) {
    const G = SHOPS[s].goods, ids = Object.keys(G), nm = i => G[i][0], un = i => G[i][1], q = (i, k) => `${nm(i)} ${k}${un(i)}`, W = {}, S = [];
    const want = o => { Object.assign(W, o); S.push({ t: 'pick', want: { ...o } }) };
    const num = (ask, unit, ans, calc, hints, o = {}) => S.push({ t: 'num', ask, f: [{ unit, ans }], calc, hints, at: 'reg', ...o });
    const change = (total) => { const u = g === 2 ? 1000 : g === 3 ? 1000 : 10000, paid = Math.floor(total / u) * u + u; S.push({ t: 'change', paid, total, ans: paid - total, given: split(paid), calc: `${N(paid)} − ${N(total)} = ${N(paid - total)}`,
      hints: [`받은 돈에서 물건값을 빼요. ${N(paid)} − ${N(total)}`, up(total, paid)] }) };
    /* 거스름돈: 물건값에서 받은 돈까지 이어 세기 */
    const weigh = () => { const b = R(2, 5) * 100, w = R(8, 23) * 100 + (g > 3 ? 50 : 0), i = pick(ids); let t = b + w; S.push({ t: 'num', at: 'scale', show: { kind: 'dial', g: t, id: i, basket: b }, ask: `바구니째 달았어요. 바구니 무게는 ${kg(b)}이에요. ${nm(i)}만의 무게는 얼마일까요?`, f: [{ unit: 'kg', ans: Math.floor(w / 1000) }, { unit: 'g', ans: w % 1000 }], calc: `${kg(t)} − ${kg(b)} = ${kg(w)}`,
      hints: ['저울의 큰 눈금 하나는 100 g이에요. 바늘이 가리키는 무게부터 읽어요.', `바늘은 ${kg(t)}을 가리켜요. 여기서 바구니 무게 ${kg(b)}을 빼요.` + (t % 1000 < b ? ' 1 kg은 1000 g이에요.' : '')] }) };
    let say = '', a, b, c, x, y, z;
    if (g === 1) {
      [a, b, c] = some(ids, 3);
      if (n === 0) { x = R(2, 5); y = R(1, 9 - x > 4 ? 4 : 9 - x); want({ [a]: x, [b]: y }); num('담은 물건은 모두 몇 개일까요?', '개', x + y, `${x} + ${y} = ${x + y}`, [`${q(a, x)}에 이어서 ${y}만큼 더 세어요.`, seq(x, y)], { dots: [x, y] }) }
      if (n === 1) { x = R(4, 6); y = R(1, 9 - x); z = R(1, x - 1); want({ [a]: x, [b]: y }); num('담은 물건은 모두 몇 개일까요?', '개', x + y, `${x} + ${y} = ${x + y}`, [`${x}부터 이어서 세어요.`, seq(x, y)], { dots: [x, y] }); S.push({ t: 'pick', want: { [a]: x - z, [b]: y }, less: 1, say: `아, ${jo(q(a, z), '은', '는')} 뺄게요!` }); num('빼고 나면 물건은 모두 몇 개 남을까요?', '개', x + y - z, `${x + y} − ${z} = ${x + y - z}`, [`${x + y}개에서 ${z}개를 뺐어요.`, back(x + y, z)], { dots: [x + y - z, 0, z] }) }
      if (n === 2) { x = R(3, 8); y = 10 - x; want({ [a]: x }); num(`모두 10개가 되려면 ${jo(nm(b), '을', '를')} 몇 ${un(b)} 더 담아야 할까요?`, un(b), y, `${x} + ${y} = 10`, [`${x}에 얼마를 더하면 10이 될까요?`, `${x}부터 10까지 이어서 세어요: ${Array.from({ length: y }, (_, i) => x + 1 + i).join(', ')}`], { dots: [x, 0, 0, y], at: 'reg' }); S.push({ t: 'pick', want: { [a]: x, [b]: y }, say: '그만큼 더 담아 주세요!' }) }
      if (n === 3) { x = R(6, 9); y = R(11 - x, 6); want({ [a]: x, [b]: y }); num('담은 물건은 모두 몇 개일까요?', '개', x + y, `${x} + ${y} = ${x + y}`, [`${x}에 ${10 - x}을 먼저 더하면 10이 돼요.`, `${y}개를 ${10 - x}개와 ${x + y - 10}개로 갈라요. ${x} + ${10 - x} = 10, 10 + ${x + y - 10} = ${x + y}`], { dots: [x, y] }) }
      if (n === 4) { x = R(1, 4); y = R(1, 3); z = R(1, 9 - x - y > 3 ? 3 : 9 - x - y); want({ [a]: x, [b]: y, [c]: z }); num('담은 물건은 모두 몇 개일까요?', '개', x + y + z, `${x} + ${y} + ${z} = ${x + y + z}`, [`앞의 두 수부터 더해요. ${x} + ${y} = ${x + y}`, `${x + y}에 ${jo2(z)} 더 더해요.`], { dots: [x + y, z] }) }
      if (s === 'fruit' && (n === 1 || n === 3)) { const h = [['melon', 'berry'], ['melon', 'tang'], ['pear', 'berry'], ['melon', 'apple']][R(0, 3)], f = rand() < .5; S.push({ t: 'heavy', a: f ? h[1] : h[0], b: f ? h[0] : h[1], ans: h[0], ask: '저울에 올렸어요. 더 무거운 과일은 어느 것일까요?', calc: `${jo(nm(h[0]), '이', '가')} ${nm(h[1])}보다 더 무거움`, hints: ['저울은 무거운 쪽이 아래로 내려가요.', `${jo(nm(h[0]), '이', '가')} 있는 쪽이 아래로 내려갔어요.`] }) }
    }
    if (g === 2) {
      const lo = ids.filter(i => P[i] <= 300);
      if (n === 0 || n === 2 || n === 4) { let k = 0; do { [a, b] = some(ids, 2); x = n ? R(1, 2) : 1; y = 1; z = P[a] * x + P[b] * y } while ((z > 900 || (n && x < 2)) && k++ < 200); if (z > 900) { x = 1; [a, b] = ids.filter(i => P[i] <= 400).slice(0, 2); z = P[a] + P[b] } want({ [a]: x, [b]: y }); const L = x > 1 ? `${P[a]} + ${P[a]} + ${P[b]}` : `${P[a]} + ${P[b]}`;
        num('물건값은 모두 얼마일까요?', '원', z, `${L} = ${z}`, ['100원짜리 동전이 모두 몇 개인지 생각해요.', `100이 ${z / 100}개이면 ${z}이에요.`]);
        if (n) change(z); else { const giv = z >= 500 ? [...split(z - 100), 50, 50] : [...split(z - 100), 50, 50]; S.push({ t: 'num', at: 'tray', given: giv, ask: '손님이 돈을 냈어요. 낸 돈은 모두 얼마일까요?', f: [{ unit: '원', ans: z }], calc: cnt(giv, z), hints: ['큰 돈부터 차례로 세어요.', '50원짜리 두 개는 100원이에요.'] }) } }
      if (n === 1) { a = pick(lo.length ? lo : ids); x = R(3, Math.min(9, Math.floor(900 / P[a]))); z = P[a] * x; want({ [a]: x }); num('물건값은 모두 얼마일까요?', '원', z, `${P[a]}원씩 ${x}${un(a)} → ${z}원`, [`${P[a]}원은 100원짜리 ${P[a] / 100}개예요. ${P[a] / 100}씩 ${x}번이면 몇 개일까요?`, `${P[a] / 100} × ${x} = ${z / 100}이니까 100원짜리가 ${z / 100}개예요.`]); change(z) }
      if (n === 3) { a = pick(ids); x = 2; want({ [a]: x }); const t = R(1, 4), h = R(2, 9), e = R(1, 9), T = t * 1000 + h * 100 + e * 10, giv = [...Array(t).fill(1000), ...Array(h).fill(100), ...Array(e).fill(10)]; S.push({ t: 'num', at: 'tray', given: giv, ask: '손님이 저금통을 열어 보여 주었어요. 돈은 모두 얼마일까요?', say: '제 저금통에 얼마가 들었는지 세어 주세요.', f: [{ unit: '원', ans: T }], calc: `1000이 ${t}개, 100이 ${h}개, 10이 ${e}개 → ${T}`, hints: ['1000원, 100원, 10원짜리가 저마다 몇 개인지 따로 세어요.', `1000이 ${t}개, 100이 ${h}개, 10이 ${e}개인 수예요.`] }); z = P[a] * 2; num('물건값은 모두 얼마일까요?', '원', z, `${P[a]} + ${P[a]} = ${z}`, ['같은 값을 두 번 더해요.', `100이 ${z / 100}개인 수예요.`]) }
    }
    if (g === 3) {
      const mulH = (p, k) => [`${p}원씩 ${k}번이니까 ${p} × ${jo2(k)} 셈해요.`, `${Math.floor(p / 100) * 100} × ${k} = ${Math.floor(p / 100) * 100 * k}, ${p % 100} × ${k} = ${p % 100 * k}. 두 수를 더해요.`];
      const pack = () => { const i = pick(ids), k = R(3, 9), m = R(6, 9 + (k < 6 ? 5 : 0)), T = k * m; S.push({ t: 'num', at: 'box', show: { kind: 'boxes', id: i, k }, ask: `${nm(i)} ${T}${jo(un(i), '을', '를')} 상자 ${k}개에 똑같이 나누어 담으려고 해요. 한 상자에 몇 ${un(i)}씩 담을까요?`, f: [{ unit: un(i), ans: m }], calc: `${T} ÷ ${k} = ${m}`, hints: [`${jo(String(T) + un(i), '을', '를')} ${k}로 나누어요. ${T} ÷ ${k}`, `${k} × □ = ${T}에서 □를 찾아요.`] }) };
      const heavyShop = s === 'fruit' || s === 'bread';
      if (n === 0) { let k = 0; do { [a, b] = some(ids, 2); z = P[a] + P[b] } while (z > 980 && k++ < 200); want({ [a]: 1, [b]: 1 }); num('물건값은 모두 얼마일까요?', '원', z, `${P[a]} + ${P[b]} = ${z}`, [`두 값을 더해요. ${P[a]} + ${P[b]}`, '십의 자리끼리 더해서 10이거나 10보다 크면 백의 자리로 받아올려요.']); change(z) }
      if (n === 1 || n === 4) { let k = 0; do { a = pick(ids); x = R(3, 6); z = P[a] * x } while ((z > 4000 || z % 1000 === 0) && k++ < 200); want({ [a]: x }); num('물건값은 모두 얼마일까요?', '원', z, `${P[a]} × ${x} = ${z}`, mulH(P[a], x)); change(z); if (n === 4) { heavyShop ? weigh() : pack() } }
      if (n === 2) { a = pick(ids); want({ [a]: 1 }); heavyShop ? weigh() : pack() }
      if (n === 3) { let k = 0; do { [a, b, c] = some(ids, 3); z = P[a] + P[b] + P[c] } while (z % 1000 === 0 && k++ < 200); want({ [a]: 1, [b]: 1, [c]: 1 }); num('물건값은 모두 얼마일까요?', '원', z, `${P[a]} + ${P[b]} + ${P[c]} = ${z}`, [`앞의 두 값부터 더해요. ${P[a]} + ${P[b]} = ${P[a] + P[b]}`, `${P[a] + P[b]} + ${jo2(P[c])} 셈해요.`]); change(z) }
    }
    if (g === 4) {
      if (n === 0 || n === 4) { let k = 0; do { a = pick(ids); x = R(12, 29); z = P[a] * x } while ((z % 10000 === 0 || x % 10 === 0) && k++ < 200); want({ [a]: x }); num('단체 주문이에요. 물건값은 모두 얼마일까요?', '원', z, `${P[a]} × ${x} = ${N(z)}`, [`${P[a]} × ${x - x % 10}과 ${P[a]} × ${jo2(x % 10)} 따로 셈해 더해요.`, `${P[a]} × ${x - x % 10} = ${N(P[a] * (x - x % 10))}, ${P[a]} × ${x % 10} = ${N(P[a] * (x % 10))}`]); change(z) }
      if (n === 1) { a = pick(ids); want({ [a]: 2 }); const i = pick(ids), k = R(12, 24), m = R(8, 24), T = k * m; S.push({ t: 'num', at: 'box', show: { kind: 'boxes', id: i, k: 6 }, ask: `창고에 ${jo(nm(i), '이', '가')} ${T}${un(i)} 있어요. 한 상자에 ${k}${un(i)}씩 담으면 상자는 몇 개 필요할까요?`, f: [{ unit: '개', ans: m }], calc: `${T} ÷ ${k} = ${m}`, hints: [`${T} ÷ ${jo2(k)} 셈해요.`, `${k} × ${m - m % 10 || m - 1} = ${k * (m - m % 10 || m - 1)}이에요. 남은 수를 다시 ${k}${jong2(k) ? '으로' : '로'} 나누어요.`] }) }
      if (n === 2) { [a, b] = some(ids, 2); do { x = R(3, 9); y = R(3, 9); z = P[a] * x + P[b] * y } while (z % 10000 === 0); want({ [a]: x, [b]: y }); num('물건값은 모두 얼마일까요?', '원', z, `${P[a]} × ${x} + ${P[b]} × ${y} = ${N(z)}`, ['물건마다 값을 따로 셈한 다음 더해요.', `${P[a]} × ${x} = ${P[a] * x}, ${P[b]} × ${y} = ${P[b] * y}`]); change(z) }
      if (n === 3) { const wt = s === 'fruit' || s === 'bread', u = wt ? 'kg' : 'm'; let p, r; do { p = wt ? R(105, 185) : R(105, 285); r = R(4, wt ? 11 : 19) * 10 } while (p % 10 === 0 || r % 100 === 0); a = pick(ids); want({ [a]: 3 }); const pr = some(ids, 2), w = wt ? pr.map(nm) : ['빨간 끈', '파란 끈']; num(wt ? `${jo(w[0], '은', '는')} ${dec(p / 100)} kg, ${jo(w[1], '은', '는')} ${dec(r / 100)} kg이에요. 무게를 더하면 모두 몇 kg일까요?` : `선물을 묶는 데 ${jo(w[0], '을', '를')} ${dec(p / 100)} m, ${jo(w[1], '을', '를')} ${dec(r / 100)} m 썼어요. 모두 몇 m 썼을까요?`, u, +dec((p + r) / 100), `${dec(p / 100)} + ${dec(r / 100)} = ${dec((p + r) / 100)}`, ['소수점의 자리를 맞추어 더해요.', `${jo(dec(p / 100), '은', '는')} 0.01이 ${p}개, ${jo(dec(r / 100), '은', '는')} 0.01이 ${r}개예요.`], { dec: 1, at: wt ? 'scale' : 'box', show: wt ? { kind: 'dial', g: (p + r) * 10, hide: 1, ids: pr, id: a } : { kind: 'rib' } }) }
    }
    const L = Object.entries(S[0].want).map(([i, k]) => q(i, k)); say = L.join(', ') + ' 주세요.';
    return { say, want: { ...W }, steps: S, stars: 3 };
  }
  const seq = (x, y) => `${x} 다음부터 세면 ${Array.from({ length: y }, (_, i) => x + 1 + i).join(', ')}${ye(x + y)}.`, back = (x, y) => `${x}에서 거꾸로 세면 ${Array.from({ length: y }, (_, i) => x - 1 - i).join(', ')}${ye(x - y)}.`;
  const ye = n => jong2(n) ? '이에요' : '예요', jong2 = n => /[013678]$/.test(String(n)), jo2 = n => n + (jong2(n) ? '을' : '를');
  const cnt = (g, z) => { const o = {}; g.forEach(c => o[c] = (o[c] || 0) + 1); return Object.keys(o).sort((a, b) => b - a).map(c => `${c}원 ${o[c]}개`).join(', ') + ` → ${z}원` };
  /* 기본: 조건이 붙은 주문 → 물건값·거스름돈 또는 문장제 → 직접 하는 활동. 한 판에 같은 갈래는 한 번만 */
  const kit = { R, pick, some, SHOPS, won, N, kg, dec, jo, split }, W = words(kit), A2 = acts(kit), A = A2.BASE; let dw = [], da = [];
  function middle(g, s, n, P) {
    if (n === 0) { dw = some(W[g], W[g].length); da = some(A[g], A[g].length) }
    const GD = SHOPS[s].goods, ids = Object.keys(GD), same = ids.filter(i => GD[i][1] === '개'), nm = i => GD[i][0], q = (i, k) => `${nm(i)} ${k}${GD[i][1]}`, S = [], price = g > 1 && n % 2 === 0;
    const word = () => { const f = dw.pop(); S.push({ t: 'num', at: 'reg', deep: 1, lb: '문장제', k: W[g].indexOf(f), ...f(...some(same, 3).map(nm)) }) };
    const act = () => { let f = da.pop(); const c = { ids: some(same, Math.min(4, same.length)), nm, heavy: () => { if (s !== 'fruit') return A2.sums(c); const h = pick([['melon', 'berry'], ['melon', 'tang'], ['pear', 'berry'], ['melon', 'apple']]), z = rand() < .5; return { t: 'heavy', a: h[z ? 1 : 0], b: h[z ? 0 : 1], ans: h[0], ask: '저울에 올렸어요. 더 무거운 과일은 어느 것일까요?', calc: `${jo(nm(h[0]), '이', '가')} ${nm(h[1])}보다 더 무거움`, hints: ['저울은 무거운 쪽이 아래로 내려가요.', `${jo(nm(h[0]), '이', '가')} 있는 쪽이 아래로 내려갔어요.`] } } }, o = f(c); S.push(o.t ? o : { t: 'num', at: 'reg', deep: 1, k: o.lb, ...o }) };
    let want, say, hints;
    if (price) {
      let a, b, x, y, z, k = 0; do { [a, b] = some(ids, 2); x = g === 4 ? R(11, 19) : R(2, 4); y = g === 4 ? R(2, 6) : R(1, 2); z = P[a] * x + P[b] * y } while ((g < 4 && (z > 2900 || z % 1000 === 0)) && k++ < 300);
      if (z % 1000 === 0) { y++; z += P[b] } want = { [a]: x, [b]: y }; say = `${q(a, x)}, ${jo(q(b, y), '을', '를')} 주세요.`; S.push({ t: 'pick', want });
      const L = [[a, x], [b, y]], M = L.map(([i, c]) => g > 2 && c > 1 ? `${P[i]} × ${c} = ${N(P[i] * c)}` : '').filter(Boolean), v = L.map(([i, c]) => g === 2 ? Array(c).fill(P[i]).join(' + ') : N(P[i] * c)).join(' + ');
      S.push({ t: 'num', at: 'reg', ask: '담은 물건값은 모두 얼마일까요?', f: [{ unit: '원', ans: z }], calc: [...M, `${v} = ${N(z)}`].join(', '), hints: ['물건마다 값을 따로 셈한 다음 더해요.', `${jo(nm(a), '은', '는')} ${N(P[a] * x)}원, ${jo(nm(b), '은', '는')} ${N(P[b] * y)}원이에요.`] });
      const u = g === 4 ? 10000 : 1000, paid = Math.floor(z / u) * u + u; if (paid - z < u) S.push({ t: 'change', paid, total: z, ans: paid - z, given: split(paid), calc: `${N(paid)} − ${N(z)} = ${N(paid - z)}`, hints: [`받은 돈에서 물건값을 빼요. ${N(paid)} − ${N(z)}`, up(z, paid)] });
      if (n === 2) act(); else word();
    } else {
      const [a, b] = some(same, 2), x = g === 1 ? R(2, 5) : R(3, 7), m = R(0, g > 1 ? 2 : 1), d = R(1, x - 1), y = m === 0 ? x + d : m === 1 ? x - d : x * 2; want = { [a]: x, [b]: y };
      say = `${jo(nm(a), '은', '는')} ${x}개, ${jo(nm(b), '은', '는')} ${nm(a)}${m === 2 ? '의 2배만큼' : m ? `보다 ${d}개 적게` : `보다 ${d}개 더 많이`} 주세요.`; const e = m === 2 ? `${x} × 2 = ${y}` : m ? `${x} − ${d} = ${y}` : `${x} + ${d} = ${y}`;
      S.push({ t: 'pick', want, riddle: say, calc: e, hints: [`먼저 ${jo(nm(a), '을', '를')} ${x}개 담아요. ${jo(nm(b), '은', '는')} 그 수에 맞추어 셈해요.`, `${jo(nm(b), '은', '는')} ${e}만큼 담아요.`] }); word(); if (g > 1 || n % 2 || n === 2) act(); word();
    }
    return { say, want: { ...want }, steps: S, stars: 3 };
  }
  return { prices, customer, middle, hard: deep({ R, pick, some, SHOPS, won, N, kg, dec, jo, split }), R, pick };
}
