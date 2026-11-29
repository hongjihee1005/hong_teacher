/* 체스 학습관 차시 설명 영상 만들기 (2026-11-29 시범)
     node _build/chess/video/make.js m1 board64 [출력폴더]
   학습관 원본(mN.js: 설명·예시·따라 하기·연습 gen)과 지도서 글(book/guide_mN.py: 자주 하는 실수·발문),
   손으로 쓰는 말(video/extra_mN.js: 여는 말·덧붙임 설명·어린이 말투 실수·생각 예시)로 장면 목록을 만들고,
   학습관과 같은 판 그림(board.js)을 크로미움으로 한 장면씩 찍어 ffmpeg로 이어 붙임.
   나오는 것: <id>.mp4(1920×1080, 자막 그려 넣음, 소리 없음) · <id>.srt(자막) · <id>_대본.md(읽을 말 + 장면) · <id>_챕터.txt(유튜브 챕터)
   읽는 빠르기 CPS(1초에 글자 수, 띄어쓰기 뺌) — 목소리를 넣을 때 실제 길이에 맞춰 바꿈. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const HERE = __dirname, CHESS = path.join(HERE, '..');
const [MID = 'm1', LID = 'board64', OUTARG] = process.argv.slice(2);
const OUT = OUTARG || path.join(HERE, 'out');
const CPS = 4.2, THINK = 5;
const CHAPS = ['여는 말', '배워요', '예시로 보기', '같이 풀어 봐요', '자주 하는 실수', '생각해 봐요', '정리'];

/* ---- 학습관 원본 읽기 ---- */
global.window = globalThis;
['rules.js', 'pieces.js'].forEach(f => vm.runInThisContext(fs.readFileSync(path.join(CHESS, f), 'utf8'), { filename: f }));
const no = +MID.slice(1);
if (fs.existsSync(path.join(CHESS, MID + '_data.js'))) vm.runInThisContext(fs.readFileSync(path.join(CHESS, MID + '_data.js'), 'utf8'));
if (no >= 4) vm.runInThisContext(fs.readFileSync(path.join(CHESS, 'ai.js'), 'utf8'));
vm.runInThisContext(fs.readFileSync(path.join(CHESS, MID + '.js'), 'utf8'), { filename: MID + '.js' });
const MD = window.MADANG, CH = window.CH;
const EXF = path.join(HERE, 'extra_' + MID + '.js');
if (fs.existsSync(EXF)) vm.runInThisContext(fs.readFileSync(EXF, 'utf8'));
const LESSONS = []; MD.units.forEach((u, ui) => u.lessons.forEach(L => LESSONS.push(Object.assign({ unit: ui }, L))));
const li = LESSONS.findIndex(L => L.id === LID); if (li < 0) throw new Error('차시 없음: ' + LID);
const L = LESSONS[li], NEXT = LESSONS[li + 1], X = (window.VIDEO_EXTRA || {})[LID] || {};
const G = JSON.parse(cp.execFileSync('python3', ['-c', 'import sys,json;sys.path.insert(0,sys.argv[1]);import guide_' + MID + ' as g;print(json.dumps(g.G.get(sys.argv[2],{}),ensure_ascii=False))', path.join(CHESS, 'book'), LID]).toString());
let page = null; try { page = JSON.parse(fs.readFileSync(path.join(CHESS, 'book', 'student_marks_' + MID + '.json'), 'utf8'))[MID + ':l' + (li + 1)]; } catch (e) {}

/* 정해진 씨앗의 난수(같은 차시면 언제나 같은 문제) */
let seed = 7 + li * 101; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const R = {
  int: n => Math.floor(rnd() * n), pick: a => a[Math.floor(rnd() * a.length)],
  shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  sq: () => CH.name(Math.floor(rnd() * 64)),
  scatter(list) { const b = CH.board('8/8/8/8/8/8/8/8'); list.forEach(c => { let i; do { i = R.int(64); } while (b[i] !== '.' || (/p/i.test(c) && (i < 8 || i > 55))); b[i] = c; }); return b; },
  opts(a, p, n) { const o = [a]; R.shuffle(p).forEach(x => { if (o.length < (n || 4) && o.indexOf(x) < 0) o.push(x); }); return R.shuffle(o); }
};

/* ---- 글 다루기 ---- */
const plain = s => String(s || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const secs = s => Math.max(2.2, plain(s).replace(/\s/g, '').length / CPS + 0.8);
function sentences(html) { return String(html).split(/(?<=[.!?])\s+(?![^<]*>)/).map(s => s.trim()).filter(Boolean); }
/* 자막 한 줄은 34자 안팎 — 길면 띄어쓰기·쉼표 자리에서 나눔 */
function chunks(t) {
  t = plain(t); if (t.length <= 36) return [t];
  const out = []; let rest = t;
  while (rest.length > 36) { let cut = -1; for (let i = Math.min(36, rest.length - 6); i > 12; i--) if (rest[i] === ' ') { cut = i; if (/[,.!?]/.test(rest[i - 1])) break; if (i < 28) break; }
    if (cut < 0) cut = 34; out.push(rest.slice(0, cut).trim()); rest = rest.slice(cut).trim(); }
  if (rest) out.push(rest); return out;
}
const hintText = h => typeof h === 'string' ? h : h && h.text || '';
const hintMarks = hs => { let m = null; (hs || []).forEach(h => { if (h && h.marks) m = h.marks; }); return m; };

/* ---- 장면 목록 ---- */
const SC = []; let chap = 0;
const base = () => ({ badge: no + '마당 · ' + (li + 1) + '차시', title: L.title, chaps: CHAPS, chap });
/* 말하는 장면: 읽을 글(자막) 하나에 그림 하나. 길면 자막만 나눔 */
function say(view, narr) { chunks(narr).forEach(c => SC.push(Object.assign(base(), view, { sub: c, dur: secs(c), narr: c }))); }
function lines(head, html, board) { const ls = sentences(html); ls.forEach((s, i) => say({ head, lines: ls, hl: i, board }, s)); }
function boardOf(b) { return b ? Object.assign({ coords: true }, b) : null; }

function screenScenes(s, head) {
  if (s.t === 'say') return lines(head, s.text, boardOf(s.board));
  if (s.t === 'ex') {
    const ls = sentences(s.text), b0 = boardOf(s.board);
    ls.forEach((x, i) => say({ head, lines: ls, hl: i, board: b0 }, x));
    (s.frames || []).forEach(f => {
      const b = Object.assign({}, b0, { marks: f.marks || {}, arrows: f.arrows || [] });
      ['pos', 'swap', 'flip', 'coords'].forEach(k => { if (f[k] !== undefined) b[k] = f[k]; });
      if (f.mv) { const p = CH.board(typeof b.pos === 'string' ? b.pos.split(' ')[0] : '8/8/8/8/8/8/8/8'); p[CH.idx(f.mv[1])] = p[CH.idx(f.mv[0])]; p[CH.idx(f.mv[0])] = '.'; b.pos = p; b.arrows = (b.arrows || []).concat([[f.mv[0], f.mv[1]]]); }
      const cap = f.cap || '';
      if (cap) say({ head, lines: ls, hl: ls.length - 1, board: b, frameCap: cap }, cap);
      else SC.push(Object.assign(base(), { head, lines: ls, hl: ls.length - 1, board: b, sub: '', dur: 2.2, narr: '' }));
    });
  }
}

/* 문제 하나: 묻기 → (생각할 시간) → 정답과 까닭 */
function quiz(T, head, think, first) {
  const b = boardOf(T.board) || null, q = T.q;
  const ask = { head, q, opts: T.type === 'pick' ? T.opts : null, board: b };
  say(ask, plain(q));
  if (think) {
    if (first) say(Object.assign({}, ask), '영상을 잠깐 멈추고 생각해 봐도 좋아요.');
    for (let k = THINK; k >= 1; k--) SC.push(Object.assign(base(), ask, { count: k, sub: '생각해 봐요 … ' + k, dur: 1, narr: '' }));
  }
  let ansText, why = (T.hint || []).map(hintText).filter(t => t && !/반짝/.test(t) && !/[?？]\s*$/.test(plain(t))).join(' '), marks = Object.assign({}, b && b.marks);
  if (T.type === 'pick') ansText = '정답은 <b>' + T.ans + '</b>' + window.PIECES.jo(T.ans, '이에요').slice(T.ans.length) + '.';
  else if (T.type === 'click') {
    const A = T.ans;
    if (A.length >= 64) { ansText = '어느 칸을 눌러도 정답이에요.'; marks.e4 = 'ok'; }
    else { A.forEach(s => { marks[s] = (marks[s] ? [].concat(marks[s]) : []).concat(['ok']); });
      ansText = A.length === 1 ? (b && b.coords !== false ? '정답은 <b>' + A[0] + '</b> 칸이에요.' : '초록색 칸이 정답이에요.') : '초록색 칸 가운데 어느 것을 눌러도 정답이에요.'; }
  } else ansText = '정답을 판에서 확인해요.';
  const hm = hintMarks(T.hint); if (hm && T.type === 'pick') Object.keys(hm).forEach(k => { marks[k] = (marks[k] ? [].concat(marks[k]) : []).concat([].concat(hm[k]).map(v => v === 'hint' ? 'ok' : v)); });
  const rb = b ? Object.assign({}, b, { marks }) : null;
  const rev = Object.assign({}, ask, { ans: T.type === 'pick' ? T.ans : null, ansText, why: why || null, board: rb });
  say(rev, plain(ansText));
  if (why) sentences(why).forEach(s => say(rev, s));
}

/* ① 여는 말 */
chap = 0;
const goal = L.goal || L.sum;
const card0 = '<div class="k">' + no + '마당 ' + MD.title + ' · ' + (li + 1) + '차시</div><div class="t">' + L.title + '</div><div class="g">오늘의 목표 — ' + goal + '</div>';
(X.intro || ['오늘은 ‘' + L.title + '’을 배워요.']).forEach(t => say({ card: card0 }, t));
say({ card: card0 }, '오늘의 목표를 함께 읽어 봐요. ' + plain(goal));

/* ② 배워요 · ③ 예시로 보기 (학습관 화면 차례대로, 덧붙임은 그 화면 뒤에) */
const scr = L.screens || [];
scr.forEach((s, i) => {
  if (s.t === 'say') { chap = 1; screenScenes(s, '배워요'); }
  else if (s.t === 'ex') { chap = 2; screenScenes(s, '예시로 보기'); }
  (X.after && X.after[i] || []).forEach(a => { if (a.t === 'say') chap = Math.max(chap, 1); screenScenes(a, a.t === 'ex' ? (chap === 1 ? '배워요 · 더 알아보기' : '예시로 보기') : '배워요 · 더 알아보기'); });
});

/* 연습 문제 뽑기(겹치지 않게) */
const pool = []; const seen = {};
if (L.practice && L.practice.gen) for (let k = 0; k < 80 && pool.length < 14; k++) {
  const T = L.practice.gen(R); if (!T || !/^(pick|click)$/.test(T.type)) continue;
  const key = plain(T.q) + JSON.stringify(T.ans) + JSON.stringify((T.board || {}).marks || {}); if (seen[key]) continue; seen[key] = 1; pool.push(T);
}
/* ③ 예시 더 보기: 연습 문제 앞 6개를 정답과 함께 풀어 보임 */
chap = 2;
say({ head: '예시로 보기 · 더 보기', lines: ['비슷한 예시를 더 보면서 익혀 봐요.'], hl: 0, board: boardOf(scr[0] && scr[0].board) }, '비슷한 예시를 더 보면서 익혀 봐요.');
pool.slice(0, 6).forEach(T => quiz(T, '예시로 보기 · 더 보기', false));

/* ④ 같이 풀어 봐요: 따라 하기 + 연습 문제 뒤쪽 */
chap = 3;
const tasks = scr.filter(s => s.t === 'do').map(s => s.task).concat(pool.slice(6, 14));
say({ head: '같이 풀어 봐요', lines: ['이제 직접 풀어 봐요.', '문제가 나오면 정답이 나오기 전에 먼저 답을 말해 보세요.'], hl: 1, board: boardOf(scr[0] && scr[0].board) }, '이제 직접 풀어 봐요. 문제가 나오면 정답이 나오기 전에 먼저 답을 말해 보세요.');
tasks.filter(T => T && /^(pick|click)$/.test(T.type)).forEach((T, i) => quiz(T, '같이 풀어 봐요 ' + (i + 1), true, i === 0));

/* ⑤ 자주 하는 실수 */
chap = 4;
const MIS = X.mis || (G.mis || []).map(t => { const p = t.split('→'); return { wrong: p[0].trim(), fix: (p[1] || '').trim() }; });
MIS.forEach((m, i) => {
  const head = '자주 하는 실수 ' + (i + 1);
  const badH = '<div class="mis bad"><span class="tag bad">이런 실수</span>' + m.wrong + '</div>';
  const goodH = '<div class="mis good"><span class="tag good">이렇게 해요</span>' + m.fix + '</div>';
  sentences(m.wrong).forEach(s => say({ head, mis: badH, board: boardOf(m.bad) }, s));
  sentences(m.fix).forEach(s => say({ head, mis: badH + goodH, board: boardOf(m.good || m.bad) }, s));
});

/* ⑥ 생각해 봐요 (지도서 발문) */
chap = 5;
(G.ask || []).forEach((a, i) => {
  const head = '생각해 봐요 ' + (i + 1), v = { head, q: a, board: boardOf(scr[0] && scr[0].board) };
  say(v, a);
  for (let k = THINK + 3; k >= 1; k--) SC.push(Object.assign(base(), v, { count: k, sub: '생각해 봐요 … ' + k, dur: 1, narr: '' }));
  const ans = (X.askAns || [])[i];
  if (ans) { const r = Object.assign({}, v, { why: '<b>생각 예시</b> ' + ans }); sentences(ans).forEach(s => say(r, s)); }
});

/* ⑦ 정리 */
chap = 6;
const qrUrl = 'https://hongjihee1005.github.io/hong_teacher/special/chess/' + MID + '.html?b=1#l' + (li + 1);
const qrPng = path.join(OUT, 'qr_' + LID + '.png');
fs.mkdirSync(OUT, { recursive: true });
cp.execFileSync('python3', ['-c', 'import segno,sys;segno.make(sys.argv[1],error="m").save(sys.argv[2],scale=10,border=2)', qrUrl, qrPng]);
const qrData = 'data:image/png;base64,' + fs.readFileSync(qrPng).toString('base64');
const cardSum = '<div class="k">정리해요</div><div class="g">' + L.sum + '</div>';
sentences(L.sum).forEach(s => say({ card: cardSum }, s));
const cardEnd = '<div class="k">학습관에서 직접 해 봐요</div><div class="row"><img src="' + qrData + '"><div class="info">QR 코드를 찍으면<br><b>' + no + '마당 ' + (li + 1) + '차시</b>가 바로 열려요.' +
  (page ? '<br>교재: 학생용 ' + no + '권 ' + page + '쪽' : '') + (NEXT ? '<br>다음 시간: <b>' + NEXT.title + '</b>' : '') + '</div></div>';
say({ card: cardEnd }, 'QR 코드를 찍으면 체스 학습관에서 오늘 배운 것을 직접 해 볼 수 있어요.');
if (page) say({ card: cardEnd }, '교재로 공부하는 친구는 학생용 교재 ' + no + '권 ' + page + '쪽을 펴 보세요.');
if (NEXT) say({ card: cardEnd }, '다음 시간에는 ‘' + NEXT.title + '’을 배워요. 오늘도 수고했어요!');

/* ---- 찍기 ---- */
(async () => {
  const { chromium } = require(path.join(cp.execSync('npm root -g').toString().trim(), 'playwright'));
  const FR = path.join(OUT, 'frames_' + LID); fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR, { recursive: true });
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.join(HERE, 'stage.html'));
  for (const f of ['rules.js', 'pieces.js', 'board.js']) await pg.addScriptTag({ path: path.join(CHESS, f) });
  await pg.evaluate(() => document.fonts.ready);
  const list = []; let t = 0; const srt = []; const md = []; const chapAt = {};
  for (let i = 0; i < SC.length; i++) {
    const S = SC[i], file = path.join(FR, String(i).padStart(4, '0') + '.png');
    await pg.evaluate(s => window.render(s), S);
    if (i === 0) await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: file });
    if (!(S.chap in chapAt)) chapAt[S.chap] = t;
    list.push("file '" + file + "'\nduration " + S.dur.toFixed(2));
    if (S.sub) srt.push([t, t + S.dur, S.sub]);
    if (S.narr) md.push('- `' + fmt(t) + '` ' + S.narr);
    t += S.dur;
  }
  await br.close();
  list.push("file '" + path.join(FR, String(SC.length - 1).padStart(4, '0') + '.png') + "'");
  fs.writeFileSync(path.join(OUT, 'list_' + LID + '.txt'), list.join('\n'));
  const mp4 = path.join(OUT, LID + '.mp4');
  cp.execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'list_' + LID + '.txt'), '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-movflags', '+faststart', mp4]);
  function ts(x) { const h = Math.floor(x / 3600), m = Math.floor(x % 3600 / 60), s = Math.floor(x % 60), ms = Math.round((x % 1) * 1000); return [h, m, s].map(v => String(v).padStart(2, '0')).join(':') + ',' + String(ms).padStart(3, '0'); }
  function fmt(x) { return Math.floor(x / 60) + ':' + String(Math.floor(x % 60)).padStart(2, '0'); }
  fs.writeFileSync(path.join(OUT, LID + '.srt'), srt.map((s, i) => (i + 1) + '\n' + ts(s[0]) + ' --> ' + ts(s[1]) + '\n' + s[2] + '\n').join('\n'));
  const chapTxt = CHAPS.map((c, i) => i in chapAt ? fmt(chapAt[i]) + ' ' + c : null).filter(Boolean).join('\n');
  fs.writeFileSync(path.join(OUT, LID + '_챕터.txt'), chapTxt + '\n');
  fs.writeFileSync(path.join(OUT, LID + '_대본.md'), '# ' + no + '마당 ' + (li + 1) + '차시 ' + L.title + ' — 대본\n\n영상 길이 ' + fmt(t) + ' (1초에 ' + CPS + '글자로 읽는다고 잡은 길이)\n\n## 유튜브 챕터\n\n```\n' + chapTxt + '\n```\n\n## 읽을 말\n\n' + md.join('\n') + '\n');
  console.log('장면', SC.length, '· 길이', fmt(t), '→', mp4);
})().catch(e => { console.error(e); process.exit(1); });
