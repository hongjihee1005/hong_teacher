/* 체스 학습관 차시 설명 영상 만들기 (2026-11-29 시범)
     node _build/chess/video/make.js m1 board64 [출력폴더]
   학습관 원본(mN.js: 설명·예시·따라 하기·연습 gen)과 지도서 글(book/guide_mN.py: 자주 하는 실수·발문),
   손으로 쓰는 말(video/extra_mN.js: 여는 말·덧붙임 설명·어린이 말투 실수·생각 예시)로 장면 목록을 만들고,
   학습관과 같은 판 그림(board.js)을 크로미움으로 한 장면씩 찍어 ffmpeg로 이어 붙임.
   나오는 것: <id>.mp4(1920×1080, 자막 그려 넣음, 읽어 주는 소리) · <id>.srt(자막) · <id>_대본.md(읽을 말과 시각) · <id>_챕터.txt(유튜브 챕터)
   소리는 tts.py(문장 하나씩), 장면 길이 = 그 문장 소리 길이 + 0.5초. 자막은 문장을 자르지 않고 어절 단위로 줄만 바꿈(wrap).
   목소리 바꾸기: VOICE=ko-KR-InJoonNeural node make.js …  · 생각할 시간에는 1초마다 짧은 '띵' 소리. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const HERE = __dirname, CHESS = path.join(HERE, '..');
const [MID = 'm1', LID = 'board64', OUTARG] = process.argv.slice(2);
const OUT = path.resolve(OUTARG || path.join(HERE, 'out'));
const THINK = 5;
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
const RD = { a: '에이', b: '비', c: '씨', d: '디', e: '이', f: '에프', g: '지', h: '에이치' }, KO = ['일', '이', '삼', '사', '오', '육', '칠', '팔'];
/* 읽어 줄 말: 기호를 말로 바꿈(칸 이름 e4 → 이 사, 8 × 8 = 64 → 8 곱하기 8은 64) */
function speech(t) {
  return plain(t).replace(/(\d+)\s*×\s*(\d+)\s*=\s*(\d+)/g, '$1 곱하기 $2는 $3').replace(/×/g, ' 곱하기 ')
    .replace(/\b([a-h])([1-8])\b/g, (m, f, r) => RD[f] + ' ' + KO[+r - 1]).replace(/\s*→\s*/g, ', ').replace(/…/g, ', ').replace(/[‘’“”]/g, '');
}
function sentences(html) { return String(html).split(/(?<=[.!?])\s+(?![^<]*>)/).map(s => s.trim()).filter(Boolean); }
/* 자막 줄바꿈: 한 줄 38칸(한글 1칸, 숫자·영문·띄어쓰기 0.55칸) 안에서 어절 단위로, 줄 길이가 고르게, 쉼표·마침표 뒤를 먼저 */
const W = c => /[\u3131-\uD79D]/.test(c) ? 1 : 0.55, wid = t => [...t].reduce((a, c) => a + W(c), 0), LINE = 38;
function wrap(t) {
  t = plain(t); if (wid(t) <= LINE) return [t];
  const w = t.split(' '), n = w.length, best = { s: 1e9, l: null };
  const nl = wid(t) <= LINE * 2 ? 2 : 3;
  function rec(i, k, acc) {
    if (k === 1) { const l = acc.concat([w.slice(i).join(' ')]); score(l); return; }
    for (let j = i + 1; j < n; j++) rec(j, k - 1, acc.concat([w.slice(i, j).join(' ')]));
  }
  const sid = []; { let k = 0; w.forEach((x, i) => { sid.push(k); if (/[.!?]$/.test(x)) k++; }); }
  const swid = {}; w.forEach((x, i) => { swid[sid[i]] = (swid[sid[i]] || 0) + wid(x) + 0.55; });
  function score(l) { const ws = l.map(wid); if (Math.max(...ws) > LINE + 2) return;
    let s = Math.max(...ws) - Math.min(...ws); l.slice(0, -1).forEach(x => { const lw = x.split(' ').pop(); if (/[.!?]$/.test(x)) s -= 22; else if (/,$/.test(x)) s -= 6; else if (/(고|도|서|면|며|는데|지만|니까|려고)$/.test(lw)) s -= 3; if (/^[0-9]+$|^[a-h][1-8]$/.test(lw) || HOLD.test(lw)) s += 8; });
    let at = 0; l.slice(0, -1).forEach(x => { at += x.split(' ').length; if (sid[at - 1] === sid[at] && swid[sid[at]] <= 26) s += 30; if (/^(수|것|때|줄|데|만큼|뿐|번|개|칸|쪽|봐|보세요|봐요|해요|있어요|없어요|있는|없는|줘|주세요|돼요|된)/.test(w[at] || '')) s += 20; });
    if (s < best.s) { best.s = s; best.l = l; } }
  rec(0, nl, []);
  return best.l || [t];
}
/* 뒤 낱말과 떨어지면 어색한 꾸미는 말(이 뒤에서는 줄을 바꾸지 않음) */
const HOLD = /^(모두|몇|한|두|세|네|이|그|저|다|안|못|잘|더|가장|바로|아무|어느|무슨|같은|모든|이런|그런|어떤|옆으로|위아래로)$/;
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const hintText = h => typeof h === 'string' ? h : h && h.text || '';
const hintMarks = hs => { let m = null; (hs || []).forEach(h => { if (h && h.marks) m = h.marks; }); return m; };

/* ---- 장면 목록 ---- */
const SC = []; let chap = 0;
const base = () => ({ badge: no + '마당 · ' + (li + 1) + '차시', title: L.title, chaps: CHAPS, chap });
/* 말하는 장면: 문장 하나를 읽는 동안 그림 하나(문장은 자르지 않고 자막에서 줄만 바꿈). 길이는 읽어 주는 소리 길이로 나중에 정함 */
function say(view, narr) { const t = plain(narr); if (!t) return; SC.push(Object.assign(base(), view, { sub: wrap(t).map(esc).join('<br>'), subTxt: wrap(t).join('\n'), narr: t, tts: speech(t), dur: 0 })); }
function silent(view, dur, sub, snd) { SC.push(Object.assign(base(), view, { sub: sub ? esc(sub) : '', subTxt: sub || '', narr: '', dur, snd })); }
function lines(head, html, board) { const ls = sentences(html); ls.forEach((s, i) => say({ head, lines: ls, hl: i, board }, s)); }
function boardOf(b) { return b ? Object.assign({ coords: true }, b) : null; }

function screenScenes(s, head) {
  if (s.t === 'say') { const ls = sentences(s.text), b = boardOf(s.board); ls.forEach((x, i) => say({ head, lines: ls, hl: i, board: b, big: s.big || null }, x)); return; }
  if (s.t === 'ex') {
    const ls = sentences(s.text), b0 = boardOf(s.board);
    ls.forEach((x, i) => say({ head, lines: ls, hl: i, board: b0 }, x));
    (s.frames || []).forEach(f => {
      const b = Object.assign({}, b0, { marks: f.marks || {}, arrows: f.arrows || [] });
      ['pos', 'swap', 'flip', 'coords'].forEach(k => { if (f[k] !== undefined) b[k] = f[k]; });
      if (f.mv) { const p = CH.board(typeof b.pos === 'string' ? b.pos.split(' ')[0] : '8/8/8/8/8/8/8/8'); p[CH.idx(f.mv[1])] = p[CH.idx(f.mv[0])]; p[CH.idx(f.mv[0])] = '.'; b.pos = p; b.arrows = (b.arrows || []).concat([[f.mv[0], f.mv[1]]]); }
      const cap = f.cap || '';
      if (cap) say({ head, lines: ls, hl: ls.length - 1, board: b, frameCap: cap }, cap);
      else silent({ head, lines: ls, hl: ls.length - 1, board: b }, 2.2);
    });
  }
}

/* 문제 하나: 묻기 → (생각할 시간) → 정답과 까닭 */
function quiz(T, head, think, first) {
  if (typeof T === 'function') T = T(R);
  const b = boardOf(T.board) || null, q = T.q;
  const ask = { head, q, opts: T.type === 'pick' ? T.opts : null, tray: T.type === 'place' ? T.tray : null, board: b };
  say(ask, plain(q));
  if (think) {
    if (first) say(Object.assign({}, ask), '영상을 잠깐 멈추고 생각해 봐도 좋아요.');
    for (let k = THINK; k >= 1; k--) silent(Object.assign({}, ask, { count: k }), 1, '생각해 봐요 … ' + k, 'tick');
  }
  let ansText, ansNarr = null, placed = null, why = (T.hint || []).map(hintText).filter(t => t && !/반짝/.test(t) && !/[?？]\s*$/.test(plain(t))).join(' '), marks = Object.assign({}, b && b.marks);
  if (T.type === 'pick') ansText = '정답은 <b>' + T.ans + '</b>' + window.PIECES.jo(T.ans, '이에요').slice(T.ans.length) + '.';
  else if (T.type === 'click') {
    const A = T.ans;
    if (A.length >= 64) { ansText = '어느 칸을 눌러도 정답이에요.'; marks.e4 = 'ok'; }
    else { A.forEach(s => { marks[s] = (marks[s] ? [].concat(marks[s]) : []).concat(['ok']); });
      ansText = A.length === 1 ? (b && b.coords !== false ? '정답은 <b>' + A[0] + '</b> 칸이에요.' : '초록색 칸이 정답이에요.') : '초록색 칸 가운데 어느 것을 눌러도 정답이에요.'; }
  } else if (T.type === 'place') {
    const pos = (Array.isArray(b.pos) ? b.pos : CH.board(typeof b.pos === 'string' ? b.pos.split(' ')[0] : '8/8/8/8/8/8/8/8')).slice(), byP = {};
    Object.keys(T.need).forEach(sq => { pos[CH.idx(sq)] = T.need[sq]; marks[sq] = 'ok'; const c = T.need[sq]; (byP[c] = byP[c] || []).push(sq); });
    const nm = c => (CH.isW(c) ? '백 ' : '흑 ') + window.PIECES.NAME[c.toUpperCase()];
    ansText = Object.keys(byP).map(c => nm(c) + ' → <b>' + byP[c].sort().join(', ') + '</b>').join('<br> ');
    ansNarr = Object.keys(byP).map(c => window.PIECES.jo(nm(c), '은') + ' ' + byP[c].sort().join(', ')).join(', ') + '에 놓아요.';
    placed = pos;   /* 정답 판에만 씀(묻는 판은 그대로) */
  } else ansText = '정답을 판에서 확인해요.';
  if (T.type === 'click' && T.all && T.ans.length > 1 && T.ans.length < 64) ansText = '초록색 칸이 모두 정답이에요.';
  const hm = hintMarks(T.hint); if (hm && T.type === 'pick') Object.keys(hm).forEach(k => { marks[k] = (marks[k] ? [].concat(marks[k]) : []).concat([].concat(hm[k]).map(v => v === 'hint' ? 'ok' : v)); });
  const rb = b ? Object.assign({}, b, { marks }, placed ? { pos: placed } : {}) : null;
  const rev = Object.assign({}, ask, { tray: null, ans: T.type === 'pick' ? T.ans : null, ansText, why: why || null, board: rb });
  say(rev, ansNarr || plain(ansText));
  if (why) sentences(why).forEach(s => say(rev, s));
}

/* ① 여는 말 */
chap = 0;
const goal = L.goal || L.sum;
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(HERE, 'logo.png')).toString('base64');   /* 선생님 로고(초등교사 홍지희) */
const FIRSTB = ((L.screens || []).find(x => x.board) || {}).board || { pos: '8/8/8/8/8/8/8/8' };   /* 판이 없는 화면에 쓸 이 차시 첫 판 */
const BY = '<img class="logoR" src="' + LOGO + '" alt="초등교사 홍지희">';
const card0 = '<div class="k">' + no + '마당 ' + MD.title + ' · ' + (li + 1) + '차시</div><div class="t">' + L.title + '</div><div class="g"><b>오늘의 목표</b><br>' + goal + '</div>' + BY;
(X.intro || ['오늘은 ‘' + L.title + '’을 배워요.']).forEach(t => say({ card: card0 }, t));
say({ card: card0 }, '오늘의 목표를 함께 읽어 봐요.'); sentences(goal).forEach(t => say({ card: card0 }, t));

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
  const T = L.practice.gen(R); if (!T || !/^(pick|click|place)$/.test(T.type)) continue;
  const key = plain(T.q) + JSON.stringify(T.ans) + JSON.stringify((T.board || {}).marks || {}); if (seen[key]) continue; seen[key] = 1; pool.push(T);
}
/* ③ 예시 더 보기: 연습 문제 앞 6개를 정답과 함께 풀어 보임 */
chap = 2;
say({ head: '예시로 보기 · 더 보기', lines: ['비슷한 예시를 더 보면서 익혀 봐요.'], hl: 0, board: boardOf(FIRSTB) }, '비슷한 예시를 더 보면서 익혀 봐요.');
pool.slice(0, 6).forEach(T => quiz(T, '예시로 보기 · 더 보기', false));

/* ④ 같이 풀어 봐요: 따라 하기 + 연습 문제 뒤쪽 */
chap = 3;
const tasks = scr.filter(s => s.t === 'do').map(s => s.task).concat(pool.slice(6, 14));
say({ head: '같이 풀어 봐요', lines: ['이제 직접 풀어 봐요.', '문제가 나오면 정답이 나오기 전에 먼저 답을 말해 보세요.'], hl: 1, board: boardOf(FIRSTB) }, '이제 직접 풀어 봐요. 문제가 나오면 정답이 나오기 전에 먼저 답을 말해 보세요.');
tasks.map(T => typeof T === 'function' ? T(R) : T).filter(T => T && /^(pick|click|place)$/.test(T.type)).forEach((T, i) => quiz(T, '같이 풀어 봐요 ' + (i + 1), true, i === 0));

/* ⑤ 자주 하는 실수 */
chap = 4;
const MIS = X.mis || (G.mis || []).map(t => { const p = t.split('→'); return { wrong: p[0].trim(), fix: (p[1] || '').trim() }; });
MIS.forEach((m, i) => {
  const head = '자주 하는 실수 ' + (i + 1);
  const badH = '<div class="mis bad"><span class="tag bad">이런 실수</span>' + m.wrong + '</div>';
  const goodH = '<div class="mis good"><span class="tag good">이렇게 해요</span>' + m.fix + '</div>';
  sentences(m.wrong).forEach(s => say({ head, mis: badH, board: boardOf(m.bad || FIRSTB) }, s));
  sentences(m.fix).forEach(s => say({ head, mis: badH + goodH, board: boardOf(m.good || m.bad || FIRSTB) }, s));
});

/* ⑥ 생각해 봐요 (지도서 발문) */
chap = 5;
(G.ask || []).forEach((a, i) => {
  const head = '생각해 봐요 ' + (i + 1), v = { head, q: a, board: boardOf(FIRSTB) };
  say(v, a);
  for (let k = THINK + 3; k >= 1; k--) silent(Object.assign({}, v, { count: k }), 1, '생각해 봐요 … ' + k, 'tick');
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
const cardEnd = '<div class="k">학습관에서 직접 해 봐요</div><div class="row"><img class="qr" src="' + qrData + '"><div class="info">QR 코드를 찍으면<br><b>' + no + '마당 ' + (li + 1) + '차시</b>가 바로 열려요.' +
  (page ? '<br>교재: 학생용 ' + no + '권 ' + page + '쪽' : '') + (NEXT ? '<br>다음 시간: <b>' + NEXT.title + '</b>' : '') + '</div></div>' + BY;
say({ card: cardEnd }, 'QR 코드를 찍으면 체스 학습관에서 오늘 배운 것을 직접 해 볼 수 있어요.');
if (page) say({ card: cardEnd }, '교재로 공부하는 친구는 학생용 교재 ' + no + '권 ' + page + '쪽을 펴 보세요.');
if (NEXT) say({ card: cardEnd }, '다음 시간에는 ‘' + NEXT.title + '’을 배워요. 오늘도 수고했어요!');

/* ---- 읽어 주는 소리: 같은 말은 한 번만 만들고(글로 이름을 정함), 장면 길이 = 소리 길이 + 쉼 ---- */
const crypto = require('crypto');
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'sc_' + LID + '.json'), JSON.stringify(SC)); if (process.env.SCONLY) process.exit(0);
const AU = path.join(OUT, 'tts'); fs.mkdirSync(AU, { recursive: true });
const VOICE = process.env.VOICE || 'ko-KR-SunHiNeural';
const idOf = t => crypto.createHash('md5').update(VOICE + '|' + t).digest('hex').slice(0, 16);
const want = {}; SC.forEach(S => { if (S.tts) { S.aid = idOf(S.tts); want[S.aid] = S.tts; } });
fs.writeFileSync(path.join(OUT, 'tts_' + LID + '.json'), JSON.stringify(Object.keys(want).map(id => ({ id, text: want[id] }))));
cp.execFileSync('python3', [path.join(HERE, 'tts.py'), path.join(OUT, 'tts_' + LID + '.json'), AU], { stdio: 'inherit', env: Object.assign({}, process.env, { VOICE }) });
const adur = {}; Object.keys(want).forEach(id => { adur[id] = +cp.execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(AU, id + '.mp3')]).toString().trim(); });
const GAP = 0.5; /* 문장 사이 쉼(초) */
SC.forEach((S, i) => { if (S.aid) { const next = SC[i + 1]; S.dur = Math.round((adur[S.aid] + GAP + (next && next.chap !== S.chap ? 0.6 : 0)) * 100) / 100; } });

/* ---- 찍기 ---- */
(async () => {
  const { chromium } = require(path.join(cp.execSync('npm root -g').toString().trim(), 'playwright'));
  const FR = path.join(OUT, 'frames_' + LID); fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR, { recursive: true });
  const SG = path.join(OUT, 'seg_' + LID); fs.rmSync(SG, { recursive: true, force: true }); fs.mkdirSync(SG, { recursive: true });
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + path.join(HERE, 'stage.html'));
  for (const f of ['rules.js', 'pieces.js', 'board.js']) await pg.addScriptTag({ path: path.join(CHESS, f) });
  await pg.evaluate(() => document.fonts.ready);
  /* 썸네일 — 유튜브용 그림(1280×720)과 영상 맨 앞 장면(같은 그림을 1920×1080으로) */
  const TH = X.thumb || {};
  const tdata = { series: '체스 학습관 · ' + no + '마당 ' + MD.title, no: (li + 1) + '차시', title: TH.title || L.title, hook: TH.hook || '', logo: LOGO, board: Object.assign({ coords: false }, TH.board || FIRSTB) };
  const thumbPng = path.join(OUT, LID + '_썸네일.png'), thumbBig = path.join(FR, 'thumb.png');
  for (const [file, scale] of [[thumbPng, 1], [thumbBig, 1.5]]) {
    const tp = await br.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: scale });
    await tp.goto('file://' + path.join(HERE, 'thumb.html'));
    for (const f of ['rules.js', 'pieces.js', 'board.js']) await tp.addScriptTag({ path: path.join(CHESS, f) });
    await tp.evaluate(() => document.fonts.ready); await tp.evaluate(d => window.thumb(d), tdata); await tp.evaluate(() => document.fonts.ready);
    await tp.screenshot({ path: file }); await tp.close();
  }
  const TDUR = 3;
  const wraps = [], list = ["file '" + thumbBig + "'\nduration " + TDUR.toFixed(3)], alist = [];
  { const seg = path.join(SG, 'thumb.wav'); cp.execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(TDUR), seg]); alist.push("file '" + seg + "'"); } let t = TDUR; const srt = []; const md = []; const chapAt = {};
  for (let i = 0; i < SC.length; i++) {
    const S = SC[i], nm = String(i).padStart(4, '0'), file = path.join(FR, nm + '.png'), seg = path.join(SG, nm + '.wav');
    await pg.evaluate(s => window.render(s), S);
    if (i === 0) await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: file });
    const ws_ = await pg.evaluate(() => [].map.call(document.querySelectorAll('#body p, #ans, #why, .mis, .g, .info'), e => e.innerText));
    wraps.push(...ws_.filter(x => x.includes('\n')));
    /* 이 장면의 소리: 읽는 말(뒤는 조용히) / 째깍 소리 / 조용히 — 길이를 장면과 똑같이 맞춤 */
    const D = S.dur.toFixed(3);
    if (S.aid) cp.execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(AU, S.aid + '.mp3'), '-af', 'apad', '-t', D, '-ar', '44100', '-ac', '1', seg]);
    else if (S.snd === 'tick') cp.execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'sine=frequency=880:duration=0.07', '-af', 'volume=0.25,apad', '-t', D, '-ar', '44100', '-ac', '1', seg]);
    else cp.execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', D, seg]);
    alist.push("file '" + seg + "'");
    if (!(S.chap in chapAt)) chapAt[S.chap] = t;
    list.push("file '" + file + "'\nduration " + D);
    if (S.subTxt) srt.push([t, t + S.dur, S.subTxt]);
    if (S.narr) md.push('- `' + fmt(t) + '` ' + S.narr);
    t += S.dur;
  }
  await br.close();
  list.push("file '" + path.join(FR, String(SC.length - 1).padStart(4, '0') + '.png') + "'");
  fs.writeFileSync(path.join(OUT, 'list_' + LID + '.txt'), list.join('\n'));
  fs.writeFileSync(path.join(OUT, 'alist_' + LID + '.txt'), alist.join('\n'));
  const wav = path.join(OUT, LID + '_소리.wav'), mp4 = path.join(OUT, LID + '.mp4');
  cp.execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'alist_' + LID + '.txt'), '-c', 'copy', wav]);
  cp.execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'list_' + LID + '.txt'), '-i', wav,
    '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', '-shortest', '-movflags', '+faststart', mp4]);
  function ts(x) { const h = Math.floor(x / 3600), m = Math.floor(x % 3600 / 60), s = Math.floor(x % 60), ms = Math.round((x % 1) * 1000); return [h, m, s].map(v => String(v).padStart(2, '0')).join(':') + ',' + String(ms).padStart(3, '0'); }
  function fmt(x) { return Math.floor(x / 60) + ':' + String(Math.floor(x % 60)).padStart(2, '0'); }
  fs.writeFileSync(path.join(OUT, LID + '.srt'), srt.map((s, i) => (i + 1) + '\n' + ts(s[0]) + ' --> ' + ts(s[1]) + '\n' + s[2] + '\n').join('\n'));
  chapAt[0] = 0;   /* 유튜브 챕터는 0:00에서 시작해야 함(맨 앞 썸네일 3초 포함) */
  const chapTxt = CHAPS.map((c, i) => i in chapAt ? fmt(chapAt[i]) + ' ' + c : null).filter(Boolean).join('\n');
  fs.writeFileSync(path.join(OUT, LID + '_챕터.txt'), chapTxt + '\n');
  fs.writeFileSync(path.join(OUT, LID + '_대본.md'), '# ' + no + '마당 ' + (li + 1) + '차시 ' + L.title + ' — 대본\n\n영상 길이 ' + fmt(t) + ' (목소리 ' + VOICE + ')\n\n## 유튜브 챕터\n\n```\n' + chapTxt + '\n```\n\n## 읽을 말\n\n' + md.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, LID + '_줄바꿈.txt'), [...new Set(wraps)].join('\n\n') + '\n\n--- 자막 ---\n' + srt.filter(x => x[2].includes('\n')).map(x => x[2]).join('\n\n') + '\n');
  console.log('장면', SC.length, '· 길이', fmt(t), '→', mp4);
})().catch(e => { console.error(e); process.exit(1); });
