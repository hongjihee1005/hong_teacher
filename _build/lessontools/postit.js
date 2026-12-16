/* 교실 도구 · 포스트잇 보드 (2026-12-16 선생님 요청: 화면 띄워 두기와 따로)
   맨 위 창(Document PIP)은 한 번에 하나라, 그 창 하나 안에 포스트잇을 여러 장 붙임.
   Ctrl+V(키 누름)가 창을 여는 누름이 됨. 붙인 그림은 이 기기 안에서만. */
{
const $ = id => document.getElementById(id);
const COLORS = [['노랑','#fff1a8'],['분홍','#ffd9e2'],['민트','#cdf3df'],['하늘','#d7eaff'],['보라','#e6defe'],['흰색','#ffffff']];
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  x: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  pen: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  left: svg('<path d="m15 6-6 6 6 6"/>'),
  right: svg('<path d="m9 6 6 6-6 6"/>'),
  min: svg('<path d="M5 18h14"/>'),
  max: svg('<rect x="5" y="5" width="14" height="14" rx="1.5"/>'),
  rest: svg('<rect x="4" y="8" width="12" height="12" rx="1.5"/><path d="M8 8V5.5A1.5 1.5 0 0 1 9.5 4H18.5A1.5 1.5 0 0 1 20 5.5V14.5A1.5 1.5 0 0 1 18.5 16H16"/>')
};
const BOARD_CSS = $('pb-board-css').textContent;
const KEY = 'hj-pbclip';   // '켜기'(저절로 가져오기) 기억

/* ------------------------------------------------ 보드 */
const root = document.createElement('div');
root.className = 'pb-root';
root.innerHTML = `
  <div class="pb-bar">
    <span class="pb-count">포스트잇 0장</span>
    <button class="pb-btn" type="button" data-act="text" title="글 포스트잇 한 장 더하기">${IC.plus}글</button>
    <button class="pb-btn" type="button" data-act="single">한 장씩</button>
    <button class="pb-btn pb-warn" type="button" data-act="clear">모두 지우기</button>
    <span class="pb-win" role="group" aria-label="보드 크기">
      <button class="pb-ic" type="button" data-act="min" title="최소화" aria-label="최소화">${IC.min}</button>
      <button class="pb-ic" type="button" data-act="max" title="최대화" aria-label="최대화">${IC.max}</button>
    </span>
  </div>
  <div class="pb-area">
    <div class="pb-empty"><div><b>Win+Shift+S</b>로 찍고 <span class="pb-key">Ctrl</span>+<span class="pb-key">V</span></div><div>찍은 그림이 여기에 포스트잇으로 붙어요</div></div>
  </div>
  <div class="pb-nav">
    <button class="pb-ic" type="button" data-act="prev" title="앞 장">${IC.left}</button>
    <span class="pb-pos">0 / 0</span>
    <button class="pb-ic" type="button" data-act="next" title="다음 장">${IC.right}</button>
  </div>
  <div class="pb-toast" hidden></div>`;
const area = root.querySelector('.pb-area');
const emptyEl = root.querySelector('.pb-empty');
const countEl = root.querySelector('.pb-count');
const posEl = root.querySelector('.pb-pos');
const toastEl = root.querySelector('.pb-toast');
const singleBtn = root.querySelector('[data-act=single]');
const clearBtn = root.querySelector('[data-act=clear]');
const prevBtn = root.querySelector('[data-act=prev]');
const nextBtn = root.querySelector('[data-act=next]');
const minBtn = root.querySelector('[data-act=min]');
const maxBtn = root.querySelector('[data-act=max]');

const notes = [];
let seq = 0, z = 10, cur = -1, forceSingle = false, newColor = COLORS[0][1], clearArmed = 0, toastTimer = 0;

function toast(msg){
  toastEl.textContent = msg; toastEl.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.hidden = true, 2800);
}
function areaSize(){ return { W: area.clientWidth, H: area.clientHeight }; }
function isSmall(){
  if (winState === 'min') return false;
  const r = root.getBoundingClientRect();
  return r.width > 0 && (r.width < 360 || r.height < 260);
}
function clamp(n){
  const { W, H } = areaSize();
  if (!W || !H) return;
  n.w = Math.max(120, Math.min(n.w, W));
  n.h = Math.max(80, Math.min(n.h, H));
  n.x = Math.min(Math.max(n.x, 60 - n.w), W - 60);
  n.y = Math.min(Math.max(n.y, 0), H - 30);
}
function place(n){
  const s = n.el.style;
  s.left = n.x + 'px'; s.top = n.y + 'px'; s.width = n.w + 'px'; s.height = n.h + 'px';
}
function fit(n){
  if (n.userSized || n.kind !== 'image' || !n.img.naturalWidth) return;
  const { W, H } = areaSize();
  if (!W || !H) return;
  const maxW = Math.min(320, W * 0.72), maxH = H * 0.72 - 30;
  const s = Math.min(1, maxW / n.img.naturalWidth, maxH / n.img.naturalHeight);
  n.w = Math.round(n.img.naturalWidth * s);
  n.h = Math.round(n.img.naturalHeight * s) + 30;
  clamp(n); place(n);
}
function front(n){
  n.el.style.zIndex = ++z;
  cur = notes.indexOf(n);
  update();
}
function setColor(n, c){
  n.color = c; newColor = c;
  n.el.style.setProperty('--c', c);
  n.el.querySelectorAll('.pb-sw').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === c)));
}

function drag(handle, n, onMove){
  handle.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('button') || root.classList.contains('pb-single')) return;
    e.preventDefault();
    front(n);
    const start = { x: e.clientX, y: e.clientY, nx: n.x, ny: n.y, nw: n.w, nh: n.h };
    handle.setPointerCapture(e.pointerId);
    const move = ev => { onMove(ev.clientX - start.x, ev.clientY - start.y, start); clamp(n); place(n); };
    const end = () => {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  });
}

function addNote(kind, payload){
  const n = { id: ++seq, kind, url: '', x: 0, y: 0, w: kind === 'text' ? 220 : 240, h: kind === 'text' ? 150 : 190, color: newColor, userSized: false };
  const el = document.createElement('div');
  el.className = 'pb-note' + (kind === 'text' ? ' pb-text' : '');
  el.innerHTML = `
    <div class="pb-head">
      <span class="pb-no"></span>
      <button class="pb-ic" type="button" data-a="color" title="색 고르기" aria-label="색 고르기"><span class="pb-dot"></span></button>
      <button class="pb-ic" type="button" data-a="memo" title="메모 쓰기" aria-label="메모 쓰기">${IC.pen}</button>
      <button class="pb-ic" type="button" data-a="del" title="이 포스트잇 떼기" aria-label="이 포스트잇 떼기">${IC.x}</button>
    </div>
    <div class="pb-colors" hidden>${COLORS.map(([name, c]) => `<button class="pb-sw" type="button" data-c="${c}" style="background:${c}" title="${name}" aria-label="${name}" aria-pressed="false"></button>`).join('')}</div>
    <div class="pb-body">
      ${kind === 'image' ? '<img class="pb-img" alt="붙인 그림" draggable="false">' : ''}
      <textarea class="pb-memo" placeholder="${kind === 'text' ? '글을 적어요' : '짧은 메모를 적어요'}" ${kind === 'text' ? '' : 'hidden'}></textarea>
    </div>
    <div class="pb-size" title="끌어서 크기 바꾸기"></div>`;
  n.el = el;
  n.memo = el.querySelector('.pb-memo');
  const colors = el.querySelector('.pb-colors');

  if (kind === 'image') {
    n.url = payload;
    n.img = el.querySelector('.pb-img');
    n.img.addEventListener('load', () => fit(n));
    n.img.src = payload;
  } else {
    n.memo.value = payload || '';
  }

  el.addEventListener('pointerdown', () => { if (notes.includes(n) && cur !== notes.indexOf(n)) front(n); else el.style.zIndex = ++z; });
  el.querySelector('[data-a=color]').addEventListener('click', () => { colors.hidden = !colors.hidden; });
  colors.addEventListener('click', e => {
    const b = e.target.closest('.pb-sw'); if (!b) return;
    setColor(n, b.dataset.c); colors.hidden = true;
  });
  el.querySelector('[data-a=memo]').addEventListener('click', () => {
    if (kind === 'text') { n.memo.focus(); return; }
    if (n.memo.hidden) { n.memo.hidden = false; n.memo.focus(); }
    else if (!n.memo.value.trim()) n.memo.hidden = true;
    else n.memo.focus();
  });
  n.memo.addEventListener('blur', () => { if (kind !== 'text' && !n.memo.value.trim()) n.memo.hidden = true; });
  el.querySelector('[data-a=del]').addEventListener('click', () => removeNote(n));
  drag(el.querySelector('.pb-head'), n, (dx, dy, s) => { n.x = s.nx + dx; n.y = s.ny + dy; });
  drag(el.querySelector('.pb-size'), n, (dx, dy, s) => { n.w = s.nw + dx; n.h = s.nh + dy; n.userSized = true; });

  const k = notes.length % 7;
  n.x = 14 + k * 24; n.y = 14 + k * 24;
  notes.push(n);
  area.appendChild(el);
  setColor(n, n.color);
  clamp(n); place(n);
  front(n);
  return n;
}
function removeNote(n){
  const i = notes.indexOf(n);
  if (i < 0) return;
  notes.splice(i, 1);
  n.el.remove();
  if (n.url && n.url.startsWith('blob:')) URL.revokeObjectURL(n.url);
  if (cur >= notes.length) cur = notes.length - 1;
  update();
}
function update(){
  const small = isSmall();
  const single = forceSingle || small;
  root.classList.toggle('pb-small', small);
  root.classList.toggle('pb-single', single);
  if (cur >= notes.length) cur = notes.length - 1;
  if (cur < 0 && notes.length) cur = 0;
  notes.forEach((n, i) => {
    n.el.classList.toggle('pb-cur', i === cur);
    n.el.querySelector('.pb-no').textContent = String(i + 1);
  });
  countEl.textContent = `포스트잇 ${notes.length}장`;
  posEl.textContent = notes.length ? `${cur + 1} / ${notes.length}` : '0 / 0';
  prevBtn.disabled = nextBtn.disabled = notes.length < 2;
  emptyEl.hidden = notes.length > 0;
  emptyEl.style.display = notes.length ? 'none' : '';
  singleBtn.textContent = forceSingle ? '펼쳐 보기' : '한 장씩';
  onChange();
}
function step(d){
  if (!notes.length) return;
  cur = (cur + d + notes.length) % notes.length;
  update();
}
function relayout(){
  notes.forEach(n => { if (n.userSized) { clamp(n); place(n); } else if (n.img && n.img.naturalWidth) fit(n); else { clamp(n); place(n); } });
  update();
}

root.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act;
  if (act === 'text') { const n = addNote('text', ''); n.memo.focus(); }
  if (act === 'single') { forceSingle = !forceSingle; update(); }
  if (act === 'min') setWin(winState === 'min' ? 'normal' : 'min');
  if (act === 'max') setWin(winState === 'max' ? 'normal' : 'max');
  if (act === 'prev') step(-1);
  if (act === 'next') step(1);
  if (act === 'clear') {
    if (!notes.length) return;
    if (Date.now() - clearArmed < 3000) {
      [...notes].forEach(removeNote); clearArmed = 0; clearBtn.textContent = '모두 지우기';
    } else {
      clearArmed = Date.now(); clearBtn.textContent = '한 번 더 누르면 지워요';
      setTimeout(() => { if (Date.now() - clearArmed >= 2900) clearBtn.textContent = '모두 지우기'; }, 3000);
    }
  }
});
root.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) { e.preventDefault(); root.classList.add('pb-drop'); } });
root.addEventListener('dragleave', e => { if (e.target === root || !root.contains(e.relatedTarget)) root.classList.remove('pb-drop'); });
root.addEventListener('drop', e => {
  e.preventDefault(); root.classList.remove('pb-drop');
  [...e.dataTransfer.files].filter(f => f.type.startsWith('image/')).forEach(f => addImage(f));
});

function onKey(e){
  if (!root.classList.contains('pb-single') || isEditable(e.target)) return;
  if (e.target.ownerDocument !== root.ownerDocument && e.target !== root.ownerDocument) return;
  if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
  if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
}

/* ------------------------------------------------ 창처럼 최소화·최대화 (2026-12-16 선생님 요청)
   이 쪽 안: 최대화 = 보드가 화면 가득, 최소화 = 위 줄만 남김(Esc로 원래대로).
   맨 위 창: 창 크기 자체를 resizeTo로 바꿈(맨 위 창 안을 누를 때만 허용, 브라우저가 최대·최소 크기를 정함). */
let winState = 'normal', winSaved = null;
function winHost(){ return root.ownerDocument.defaultView; }
function resizePip(w, h){
  try { pip.resizeTo(Math.round(w), Math.round(h)); return true; }
  catch (err) { console.warn('맨 위 창 크기 바꾸기 실패:', err); return false; }
}
function setWin(next){
  const prev = winState;
  if (next === prev) return;
  if (pip && winHost() === pip) {
    if (prev === 'normal') winSaved = { w: pip.outerWidth, h: pip.outerHeight };
    let ok = true;
    if (next === 'max') ok = resizePip(pip.screen.availWidth, pip.screen.availHeight);
    else if (next === 'min') ok = resizePip(Math.min(360, pip.outerWidth), (pip.outerHeight - pip.innerHeight) + 48);
    else if (winSaved) ok = resizePip(winSaved.w, winSaved.h);
    if (!ok && next === 'max') { toast('브라우저가 크기 바꾸기를 막았어요. 창 가장자리를 끌어 주세요.'); return; }
  }
  winState = next;
  root.classList.toggle('pb-min', next === 'min');
  if (!pip) {
    holder.classList.toggle('pb-full', next === 'max');
    holder.classList.toggle('pb-mini', next === 'min');
    document.documentElement.classList.toggle('pb-noscroll', next === 'max');
  }
  minBtn.title = next === 'min' ? '원래 크기' : '최소화';
  maxBtn.title = next === 'max' ? '원래 크기' : '최대화';
  minBtn.innerHTML = next === 'min' ? IC.rest : IC.min;
  maxBtn.innerHTML = next === 'max' ? IC.rest : IC.max;
  minBtn.setAttribute('aria-label', minBtn.title); maxBtn.setAttribute('aria-label', maxBtn.title);
  requestAnimationFrame(relayout);
}
function resetWin(){
  winState = 'normal'; winSaved = null;
  root.classList.remove('pb-min');
  holder.classList.remove('pb-full', 'pb-mini');
  document.documentElement.classList.remove('pb-noscroll');
  minBtn.title = '최소화'; maxBtn.title = '최대화';
  minBtn.setAttribute('aria-label', '최소화'); maxBtn.setAttribute('aria-label', '최대화');
  minBtn.innerHTML = IC.min; maxBtn.innerHTML = IC.max;
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pip && winState !== 'normal' && !isEditable(e.target)) setWin('normal'); });

/* ------------------------------------------------ 붙이기 */
function isEditable(t){
  return !!(t && t.closest && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'));
}
let lastKey = null, lastAutoKey = null, lastAutoAt = 0;
async function keyOf(blob){
  const b = new Uint8Array(await blob.arrayBuffer());
  let h = 2166136261;
  const stepN = Math.max(1, Math.floor(b.length / 8192));
  for (let i = 0; i < b.length; i += stepN) { h ^= b[i]; h = Math.imul(h, 16777619); }
  return blob.size + ':' + (h >>> 0);
}
function addImage(blob, key){
  const n = addNote('image', URL.createObjectURL(blob));
  if (key) lastKey = key; else keyOf(blob).then(k => { lastKey = k; }).catch(() => {});
  return n;
}
function addText(text){ return addNote('text', String(text)); }

function onPaste(e){
  const dt = e.clipboardData; if (!dt) return;
  const files = [...dt.items].filter(i => i.kind === 'file' && i.type.startsWith('image/')).map(i => i.getAsFile()).filter(Boolean);
  const text = (dt.getData('text/plain') || '').trim();
  const editing = isEditable(e.target);
  if (!files.length && (!text || editing)) return;
  e.preventDefault();
  if (!pip) openPip({ quiet: true });          /* Ctrl+V 누른 그 순간 안에서 창을 엽니다 */
  if (files.length) {
    files.forEach(f => {
      keyOf(f).then(k => {
        if (k === lastAutoKey && Date.now() - lastAutoAt < 15000) return; /* 자동 받기로 방금 붙은 그림이면 또 붙이지 않아요 */
        addImage(f, k);
      }).catch(() => addImage(f));
    });
  } else {
    addText(text.slice(0, 2000));
  }
}

/* ------------------------------------------------ 맨 위 창 */
const holder = $('pb-holder'), away = $('pb-away'), openBtn = $('pb-open'), statusEl = $('pb-status'), autoBtn = $('pb-auto'), fileIn = $('pb-file');
holder.appendChild(root);
const inFrame = (() => { try { return window.top !== window; } catch (_) { return true; } })();
const hasApi = 'documentPictureInPicture' in window;
const canPip = hasApi && !inFrame && window.isSecureContext;
let pip = null, opening = null, pendingOpen = false, auto = false, statusMsg = '', statusWarn = false;

function say(msg, warn){ statusMsg = msg; statusWarn = !!warn; onChange(); }

function openPip(opt = {}){
  if (pip) { try { pip.focus(); } catch (_) {} return Promise.resolve(true); }
  if (opening) return opening;
  if (!canPip) {
    if (!opt.quiet) say(inFrame ? '다른 쪽 안에 들어 있어 맨 위 창은 열 수 없어요. 이 쪽을 따로 열어 주세요.' : '이 브라우저는 맨 위 창을 지원하지 않아요. 크롬이나 엣지에서 열어 주세요.', true);
    return Promise.resolve(false);
  }
  const w = Math.min(560, Math.max(380, Math.round(screen.availWidth * 0.26)));
  opening = documentPictureInPicture.requestWindow({ width: w, height: Math.round(w * 0.85) })
    .then(win => {
      resetWin();
      pip = win;
      const d = win.document;
      d.documentElement.classList.add('pb-pip');
      d.documentElement.lang = 'ko';
      d.title = '포스트잇';
      const st = d.createElement('style'); st.textContent = BOARD_CSS; d.head.appendChild(st);
      d.body.appendChild(root);
      d.addEventListener('paste', onPaste);
      d.addEventListener('keydown', onKey);
      win.addEventListener('resize', relayout);
      win.addEventListener('focus', () => setTimeout(() => checkClipboard(win), 80));
      win.addEventListener('pagehide', () => {
        holder.appendChild(root);
        pip = null;
        resetWin();
        requestAnimationFrame(relayout);
      });
      pendingOpen = false; statusMsg = ''; statusWarn = false;
      requestAnimationFrame(relayout);
      return true;
    })
    .catch(err => {
      pendingOpen = true;
      say('창이 바로 열리지 않았어요. 화면을 한 번 누르거나 ‘맨 위에 띄우기’를 누르면 떠요.', true);
      console.warn('맨 위 창 열기 실패:', err);
      return false;
    })
    .finally(() => { opening = null; onChange(); });
  return opening;
}

/* 자동 받기: 이 페이지나 떠 있는 창으로 돌아오면 클립보드의 새 그림을 가져와요 */
async function readClipboardImage(win){
  const items = await win.navigator.clipboard.read();
  for (const it of items) {
    const t = it.types.find(x => x.startsWith('image/'));
    if (t) { const blob = await it.getType(t); return { blob, key: await keyOf(blob) }; }
  }
  return null;
}
let checking = false;
async function checkClipboard(win){
  if (!auto || checking) return;
  checking = true;
  try {
    const r = await readClipboardImage(win);
    if (lastKey === 'pending') { lastKey = r ? r.key : null; return; }   // 다시 켠 뒤 첫 읽기 = 이미 있던 그림
    if (r && r.key !== lastKey) {
      if (!pip && canPip) {
        if (navigator.userActivation && navigator.userActivation.isActive) openPip({ quiet: true });
        else { pendingOpen = true; say('새로 찍은 그림을 받았어요. 화면을 한 번 누르면 맨 위에 띄워요.'); }
      }
      lastAutoKey = r.key; lastAutoAt = Date.now();
      addImage(r.blob, r.key);
    }
  } catch (_) { /* 창에 초점이 없거나 허용 전이면 조용히 넘어가요 */ }
  finally { checking = false; }
}
autoBtn.addEventListener('click', async () => {
  if (auto) { auto = false; try { localStorage.removeItem(KEY); } catch (_) {} say(''); return; }
  try {
    if (!navigator.clipboard || !navigator.clipboard.read) throw new Error('no clipboard');
    const r = await readClipboardImage(window);      /* 처음 한 번 브라우저가 허용을 물어요 */
    lastKey = r ? r.key : null;                      /* 켜기 전에 있던 그림은 붙이지 않아요 */
    auto = true; try { localStorage.setItem(KEY, '1'); } catch (_) {}
    say('');
  } catch (_) {
    auto = false;
    say(inFrame ? '다른 쪽 안에 들어 있어 저절로 가져오기를 쓸 수 없어요. Ctrl+V로 붙여 주세요.' : '브라우저가 클립보드 읽기를 허용하지 않았어요. 주소창 왼쪽 자물쇠에서 허용할 수 있어요.', true);
  }
});
window.addEventListener('focus', () => setTimeout(() => checkClipboard(window), 80));
setInterval(() => {   // 1.2초마다: 초점이 있는 창(이 쪽 또는 맨 위 창)에서만 읽을 수 있음
  if (!auto) return;
  if (pip && pip.document.hasFocus()) checkClipboard(pip);
  else if (!document.hidden && document.hasFocus()) checkClipboard(window);
}, 1200);
try {   // 전에 켜 두었으면 다시 켬(켤 때 이미 있던 그림은 붙이지 않음)
  if (localStorage.getItem(KEY) === '1' && navigator.clipboard && navigator.clipboard.read && !inFrame) {
    auto = true;
    readClipboardImage(window).then(r => { lastKey = r ? r.key : null; }).catch(() => { lastKey = lastKey || 'pending'; });
  }
} catch (_) {}
document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(() => checkClipboard(window), 80); });

/* 창이 못 열렸을 때: 다음에 화면을 누르거나 키를 누르는 순간 엽니다 */
function tryPending(){ if (pendingOpen && !pip && canPip && notes.length) openPip({ quiet: true }); }
document.addEventListener('pointerdown', tryPending, true);
document.addEventListener('keydown', e => { if (!['Control','Shift','Alt','Meta','Escape','Tab'].includes(e.key) && !(e.ctrlKey && e.key.toLowerCase() === 'v')) tryPending(); }, true);
document.addEventListener('paste', onPaste);
document.addEventListener('keydown', onKey);
window.addEventListener('resize', () => { if (!pip) relayout(); });

openBtn.addEventListener('click', () => openPip());
$('pb-back').addEventListener('click', () => { if (pip) pip.close(); });
$('pb-pick').addEventListener('click', () => fileIn.click());
fileIn.addEventListener('change', () => {
  const files = [...fileIn.files].filter(f => f.type.startsWith('image/'));
  files.forEach(f => addImage(f));
  fileIn.value = '';
  if (files.length && !pip && canPip) say('그림을 붙였어요. ‘맨 위에 띄우기’를 누르면 맨 위 창에 떠요.');
});

function onChange(){
  if (!statusEl) return;
  away.hidden = !pip;
  openBtn.textContent = pip ? '📌 맨 위 창 앞으로' : '📌 맨 위에 띄우기';
  openBtn.disabled = !canPip;
  autoBtn.setAttribute('aria-pressed', String(auto));
  autoBtn.textContent = auto ? '끄기' : '✅ 켜기';
  autoBtn.classList.toggle('go', !auto);
  const ast = $('pb-autost');
  if (ast) { ast.textContent = auto ? '✔ 켜짐 · Win+Shift+S로 찍고 이 창으로 돌아오세요' : '꺼져 있어요'; ast.className = 'ls-state' + (auto ? ' on' : ''); }
  let msg = statusMsg, warn = statusWarn;
  if (!msg) {
    if (pip) msg = `맨 위 창에 포스트잇 ${notes.length}장이 떠 있어요 · Ctrl+V로 한 장 더`;
    else if (canPip) msg = '';
    else if (inFrame) { msg = '다른 쪽 안에 들어 있어 맨 위 창은 열리지 않아요. 붙이기·옮기기·색·메모는 아래 보드에서 할 수 있어요.'; warn = true; }
    else { msg = '이 브라우저는 맨 위 창을 지원하지 않아요(크롬·엣지 116 이상). 대신 아래 보드에 붙여 둘게요.'; warn = true; }
  }
  statusEl.textContent = msg || '';
  statusEl.className = 'lt-msg pb-msg ' + (warn ? 'bad' : 'ok');
}

/* 다른 코드에서 쓰는 입구 */
window.PostitBoard = {
  addImage: blob => addImage(blob),
  addText: text => addText(text),
  open: () => openPip(),
  get count(){ return notes.length; }
};
relayout();
}
