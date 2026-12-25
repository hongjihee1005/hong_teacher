/* 체스 학습관 전자칠판 수업 판 만들기 (2026-12-25)
     node _build/chess/class/build.js m1 [차시id,…]   → special/chess/class/m1.html
   차시 설명 영상(video/make.js)과 같은 장면 목록을 SCONLY로 받아,
   ① 생각할 시간(초 세기) 장면은 빼고 ② 그림이 같은 장면은 한 장면으로 합치고(읽을 말만 이어 붙임)
   ③ 영상 전용 말('영상을 잠깐 멈추고…')은 뺀 뒤, 선생님이 한 장면씩 넘기는 화면(player.js)에 넣음.
   문제 장면에는 make.js가 넣은 정답 열쇠(task)가 있어 반 전체가 판을 직접 눌러 풀 수 있음. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const HERE = __dirname, CHESS = path.join(HERE, '..'), ROOT = path.join(CHESS, '..', '..');
const [MID = 'm1', ONLY] = process.argv.slice(2);

/* 마당 차시 목록 */
global.window = globalThis;
const vm = require('vm');
['rules.js', 'pieces.js'].forEach(f => vm.runInThisContext(fs.readFileSync(path.join(CHESS, f), 'utf8')));
const no = +MID.slice(1);
if (fs.existsSync(path.join(CHESS, MID + '_data.js'))) vm.runInThisContext(fs.readFileSync(path.join(CHESS, MID + '_data.js'), 'utf8'));
if (no >= 4) vm.runInThisContext(fs.readFileSync(path.join(CHESS, 'ai.js'), 'utf8'));
vm.runInThisContext(fs.readFileSync(path.join(CHESS, MID + '.js'), 'utf8'));
const MD = window.MADANG;
const LES = []; MD.units.forEach((u, ui) => u.lessons.forEach(L => LES.push({ id: L.id, title: L.title, unit: ui })));
const want = ONLY ? ONLY.split(',') : LES.map(l => l.id);

const LOGO = 'data:image/webp;base64,' + fs.readFileSync(path.join(HERE, 'logo_s.webp')).toString('base64');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'csclass-'));
const DROP = ['sub', 'subTxt', 'narr', 'tts', 'dur', 'aid', 'snd', 'badge', 'title', 'chaps'];
/* 장면 목록 저장본 scenes/mN.json — 영상 도구(video/make.js)·지도서 글(book/)이 없는 곳(사이트 main)에서도 다시 만들 수 있게 저장본을 같이 둠.
   영상 도구가 있으면 새로 뽑아 저장본도 바꾸고, 없거나 CACHED=1이면 저장본을 씀 */
const MAKE = path.join(CHESS, 'video', 'make.js'), CFILE = path.join(HERE, 'scenes', MID + '.json');
const FRESH = fs.existsSync(MAKE) && fs.existsSync(path.join(CHESS, 'book')) && !process.env.CACHED;
const CACHE = fs.existsSync(CFILE) ? JSON.parse(fs.readFileSync(CFILE, 'utf8')) : {};
const lessons = [];
want.forEach(id => {
  const li = LES.findIndex(l => l.id === id); if (li < 0) throw new Error('차시 없음: ' + id);
  let SC;
  if (FRESH) {
    cp.execFileSync('node', [MAKE, MID, id, TMP], { env: Object.assign({}, process.env, { SCONLY: '1' }), stdio: ['ignore', 'ignore', 'inherit'] });
    SC = JSON.parse(fs.readFileSync(path.join(TMP, 'sc_' + id + '.json'), 'utf8'));
  } else { if (!CACHE[id]) throw new Error('장면 저장본에 없는 차시: ' + id + ' (영상 도구가 있는 곳에서 다시 만드세요)'); SC = null; }
  const steps = SC ? [] : CACHE[id];
  if (SC) SC.forEach(S => {
    if (S.count) return;                                           /* 생각할 시간 초 세기 */
    if (/영상/.test(S.narr || '')) return;                          /* 영상에만 맞는 말 */
    const v = {}; Object.keys(S).forEach(k => { if (DROP.indexOf(k) < 0 && S[k] !== null && S[k] !== undefined && S[k] !== false) v[k] = S[k]; });
    if (v.card) v.card = v.card.split(/data:image\/png;base64,[A-Za-z0-9+/=]{20000,}/).join('@LOGO@');   /* 큰 로고는 한 번만 넣음 */
    const key = JSON.stringify(v), last = steps[steps.length - 1];
    if (last && last._k === key) { if (S.tts) last.say.push(S.tts); return; }
    v._k = key; v.say = S.tts ? [S.tts] : []; steps.push(v);
  });
  steps.forEach(s => delete s._k); CACHE[id] = steps;
  lessons.push({ id, no: li + 1, title: LES[li].title, unit: LES[li].unit, steps });
  process.stdout.write(id + ' ' + steps.length + '장면  ');
});
fs.rmSync(TMP, { recursive: true, force: true });
if (FRESH) { fs.mkdirSync(path.dirname(CFILE), { recursive: true }); const keep = {}; LES.forEach(l => { if (CACHE[l.id]) keep[l.id] = CACHE[l.id]; }); fs.writeFileSync(CFILE, JSON.stringify(keep)); }

const DATA = { no, title: MD.title, units: MD.units.map(u => u.title), all: LES.map((l, i) => ({ id: l.id, no: i + 1, title: l.title, unit: l.unit })), lessons };
const rd = f => fs.readFileSync(path.join(HERE, f), 'utf8');
let html = rd('page.html')
  .replace('{TITLE}', no + '마당 ' + MD.title)
  .replace('{CSS}', () => rd('player.css'))
  .replace('{LIB}', () => ['rules.js', 'pieces.js', 'board.js'].map(f => fs.readFileSync(path.join(CHESS, f), 'utf8')).join('\n'))
  .replace('{DATA}', () => 'window.CLS=' + JSON.stringify(DATA).replace(/</g, '\\u003c') + ';window.CLS_LOGO="' + LOGO + '";')
  .replace('{JS}', () => rd('player.js'));
const out = path.join(ROOT, 'special', 'chess', 'class'); fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, MID + '.html'), html);
console.log('\n→ special/chess/class/' + MID + '.html', Math.round(html.length / 1024) + 'KB');
