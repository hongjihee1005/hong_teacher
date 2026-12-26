/* 말하기·쓰기 채점(화면 없이 셈만 — test.mjs가 점검). 발음 점수가 아니라 '정답 문장의 낱말 가운데 몇 개를 알아들었나'를 셈 */
const N = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], CO = 'red blue yellow green white pink'.split(' ');
/* 물건 → 영어 이름 [하나, 여럿]. 셀 수 없거나 짝으로 쓰는 것은 '* …' */
const IT = { berry: ['strawberry', 'strawberries'], peach: ['peach', 'peaches'], giraffe: ['giraffe', 'giraffes'], lolly: ['lollipop', 'lollipops'], robo: ['robot', 'robots'], sph: ['ball', 'balls'], teddy: ['teddy bear', 'teddy bears'], umb: ['umbrella', 'umbrellas'], glue: '* glue', tape: '* tape', toast: '* bread', scissors: '*scissors', grape: '* grapes' };
const cap = s => s[0].toUpperCase() + s.slice(1);
/* 주문하는 말: 'hat:blue*1' → 'One blue hat, please.' */
export function orderOf(t) { const [, k, c, n] = t.match(/^([a-z]+)(?::([a-z]+))?\*(\d+)$/), w = IT[k] || [k, k + 's']; if (typeof w === 'string') return cap((w[1] === ' ' ? 'some ' + w.slice(2) : w.slice(1))) + ', please.'; return cap(`${N[n]} ${c ? c + ' ' : ''}${w[n > 1 ? 1 : 0]}, please.`) }
/* 학년마다 다른 주문 꼴: 4 Can I have …? · 5 I'd like … · 6 Could I get …? */
export const PAT = { 4: 'Can I have ○○, please?', 5: "I'd like ○○, please.", 6: 'Could I get ○○, please?' };
export const ask = (t, g) => { const s = orderOf(t), c = s.slice(0, -9); return PAT[g] ? PAT[g].replace('○○', c[0].toLowerCase() + c.slice(1)) : s };
/* 이렇게도 말해요 — 주문. 가게마다 알맞은 말, 자기 학년의 꼴은 빼고 셋 */
const VAR = { x: [['Can I get ○○, please?', '… 주시겠어요?', '두루'], ["I'll take ○○, please.", '…로 할게요.', '두루'], ['Could I have ○○, please?', '… 주실 수 있을까요?', '공손']], library: [['Can I check out ○○, please?', '… 빌려 갈 수 있나요?', '두루'], ["I'd like to borrow ○○, please.", '… 빌리고 싶어요.', '공손'], ["I'm looking for ○○.", '… 찾고 있어요.', '두루']], post: [["I'm here to pick up ○○.", '… 찾으러 왔어요.', '두루'], ['Can I pick up ○○, please?', '… 찾아갈 수 있을까요?', '두루'], ['Could you give me ○○, please?', '… 주실 수 있을까요?', '공손']] };
export const vary = (t, s) => { let c = orderOf(t).slice(0, -9); c = c[0].toLowerCase() + c.slice(1); c = c.replace(/^one (?=[aeiou])/, 'an ').replace(/^one /, 'a '); return (VAR[s] || VAR.x).map(([e, k, u]) => [e.replace('○○', c), k, u]) };
/* 줄임말은 풀고, 소리가 같은 말은 하나로 */
const SH = { "i'm": 'i am', im: 'i am', "it's": 'it is', its: 'it is', "she's": 'she is', "he's": 'he is', "what's": 'what is', "they're": 'they are', "we're": 'we are', "you're": 'you are', "i'll": 'i will', "they'll": 'they will', "isn't": 'is not', "don't": 'do not', "can't": 'can not', cannot: 'can not', "i'd": 'i would', ok: 'okay', "that's": 'that is', "who's": 'who is', "where's": 'where is', "how's": 'how is', "there's": 'there is', "let's": 'let us', "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have', "she'd": 'she would', "he'd": 'he would', "they'd": 'they would', "we'd": 'we would', "you'd": 'you would', "it'll": 'it will', "she'll": 'she will', "he'll": 'he will', "we'll": 'we will', "you'll": 'you will', "that'll": 'that will', "didn't": 'did not', "doesn't": 'does not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "won't": 'will not', "wouldn't": 'would not', "couldn't": 'could not', "shouldn't": 'should not', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not' };
const SAME = { too: 'two', to: 'two', for: 'four', fore: 'four', won: 'one', ate: 'eight', blew: 'blue', read: 'red', flour: 'flower', flours: 'flowers', buy: 'by', bye: 'by', their: 'there', write: 'right', son: 'sun', wrote: 'rote', our: 'hour', pare: 'pear', pair: 'pear', pairs: 'pears', "o'clock": 'oclock', birthdays: 'birthday', "birthday's": 'birthday', donuts: 'donuts', doughnuts: 'donuts', doughnut: 'donut', "friend's": 'friends', "friends'": 'friends', "mother's": 'mothers', 'grey': 'gray' };
const NAME = new Set(["mia", "mia's", "ben", "luna", "coco", "max", "leo", "dolly", "dolly's", "ella", "jeju"]);   // 이름은 기계가 잘 못 알아들으므로 세지 않음
const FUNC = new Set('a an the is am are be it i he she they we you my for four to two of in on at by with and some please do can will was were them have has going me could'.split(' '));
const KEY = new Set(['yes', 'no', 'not', 'sorry', ...N, ...CO]);
const base = s => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\$(\d+)(?:\.00)?/g, '$1 dollars').replace(/\b(\d{1,2}):00\b/g, "$1 o'clock").replace(/-/g, ' ').replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean).map(w => w.replace(/^'+|'+$/g, (m, i) => i ? (/s'$/.test(w) ? "'" : '') : '')).filter(Boolean);
const open = w => (SH[w] || w).split(' ');
const snd = w => /^\d+$/.test(w) && +w < N.length ? N[+w] : SAME[w] || w;
/* 정답 문장을 보이는 낱말로 나눔 */
export const words = s => s.split(/\s+/).filter(Boolean);
/* 가장 긴 공통 차례(LCS)로 정답의 어느 낱말이 나왔는지 */
function hit(T, H, eq) { const n = T.length, m = H.length, D = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); for (let i = n - 1; i >= 0; i--)for (let j = m - 1; j >= 0; j--)D[i][j] = eq(T[i], H[j]) ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]); const r = Array(n).fill(false), u = Array(m).fill(false); for (let i = 0, j = 0; i < n && j < m;) { if (eq(T[i], H[j]) && D[i][j] === D[i + 1][j + 1] + 1) { r[i] = u[j] = true; i++; j++ } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++ } return [r, u] }
const one = w => w === 'a' || w === 'an' ? 'one' : w;
/* 들은 말 하나 채점 → {w:[{t,ok,name}], pct, n, all, pass} */
export function hear(target, said, order) {
  const W = words(target), P = [], I = []; W.forEach((w, i) => base(w).flatMap(open).forEach(p => { P.push(p); I.push(i) }));
  const f = w => { const s = snd(w); return order ? one(s) : s }, H = base(said).flatMap(open), [r] = hit(P.map(f), H.map(f), (a, b) => a === b);
  const w = W.map((t, i) => { const k = I.map((x, j) => x === i ? j : -1).filter(j => j >= 0), b = base(t); return { t, ok: k.length > 0 && k.every(j => r[j]), name: b.some(x => NAME.has(x.replace(/'s$/, ''))), key: k.some(j => KEY.has(P[j])), func: k.every(j => FUNC.has(P[j]) && !(order && KEY.has(P[j]))) } });
  const C = w.filter(x => !x.name), n = C.filter(x => x.ok).length, pct = Math.round(n / C.length * 100);
  /* 통과: 뜻을 정하는 낱말(수·색·yes/no·이름씨)은 모두, 나머지까지 합쳐 70% 이상(주문은 짧아서 세 낱말 가운데 둘). 정답이 yes인데 no라고 한 것은 위에서 걸러짐 */
  const no = H.includes('not') || H.includes('no'), tn = P.includes('not') || P.includes('no');
  return { w, n, all: C.length, pct, said: said.trim(), pass: n > 0 && pct >= (order ? 66 : 70) && C.every(x => x.ok || x.func) && !(no && !tn) }
}
/* 기계가 내놓은 후보 여럿 가운데 가장 잘 맞는 것 */
export const best = (target, L, order) => L.map(s => hear(target, s, order)).sort((a, b) => b.pass - a.pass || b.pct - a.pct)[0] || hear(target, '', order);
/* 주문: 세 쟁반의 말과 모두 견주어 어느 쟁반인지 */
export function which(phr, right, L, more) { const R = phr.map((p, i) => [p, ...(more ? more[i] : [])].map(x => best(x, L, 1)).sort((a, b) => b.pass - a.pass || b.pct - a.pct)[0]), me = R[right], P = R.map((r, i) => i).filter(i => R[i].pass).sort((a, b) => R[b].pct - R[a].pct || (b === right) - (a === right)); return { i: P[0] ?? -1, r: me } }
/* ── 쓰기 ── */
/* 쓴 문장: 큰 글자·부호는 틀린 것으로 세지 않고 tidy로 알려 줌 */
export function wrote(target, s, order) { const W = words(target), P = [], I = []; W.forEach((w, i) => base(w).flatMap(open).forEach(p => { P.push(p); I.push(i) })); const f = w => order ? one(w) : w, H = base(s).flatMap(open), [r, u] = hit(P.map(f), H.map(f), (a, b) => a === b), w = W.map((t, i) => ({ t, ok: I.every((x, j) => x !== i || r[j]) })), ok = w.every(x => x.ok) && u.every(Boolean); return { w, ok, n: w.filter(x => x.ok).length, all: W.length, extra: !u.every(Boolean), tidy: ok && s.trim().replace(/\s+/g, ' ').replace(/[’‘]/g, "'") !== target } }
/* 3학년 낱말 카드: 문장부호를 뗀 낱말 + 다른 카드 */
export const bare = w => w.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '');
export function cards(target, others, more) { const W = words(target).map(bare), X = []; others.forEach(o => words(o).map(bare).forEach(w => { if (![...W, ...X].some(y => y.toLowerCase() === w.toLowerCase())) X.push(w) })); return { W, X: X.slice(0, more) } }
/* 4학년 빈칸: 뜻을 정하는 낱말 두 개까지(이름은 빼고, 긴 것부터) */
export function gaps(target) { const W = words(target), G = W.map((w, i) => [i, bare(w)]).filter(([, w]) => { const l = w.toLowerCase(); return /^[A-Za-z]+$/.test(w) && w.length > 2 && !NAME.has(l) && (KEY.has(l) || !FUNC.has(l)) && l !== 'please' }).sort((a, b) => b[1].length - a[1].length || a[0] - b[0]).slice(0, 2).map(x => x[0]).sort((a, b) => a - b); return G.length ? G : [0] }
