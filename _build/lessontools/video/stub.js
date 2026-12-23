/* 설명 영상 녹화용: 가짜 바탕화면·화면 공유·맨 위 창, 커서, 자막 (영상 만들 때만 넣음) */
(() => {
if (window.top !== window) return;
const W = 1280, H = 720;
const FONT = '"Pretendard Variable",Pretendard,"Noto Sans CJK KR","Malgun Gothic",sans-serif';

/* ---------- 바탕화면 그림 ---------- */
function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
function taskbar(x) {
  x.fillStyle = 'rgba(232,236,243,.96)'; x.fillRect(0, H - 44, W, 44);
  x.fillStyle = '#c9d0dc'; x.fillRect(0, H - 44, W, 1);
  const ic = [['#2B6FD8', '#fff'], ['#D9462F', '#fff'], ['#F2B233', '#fff'], ['#1F8060', '#fff'], ['#5B3FB8', '#fff']];
  ic.forEach((c, i) => { x.fillStyle = c[0]; rr(x, W / 2 - 130 + i * 52, H - 36, 30, 28, 6); x.fill(); });
  x.fillStyle = '#334'; x.font = '600 13px ' + FONT; x.textAlign = 'right'; x.fillText('오전 10:24', W - 18, H - 17); x.textAlign = 'left';
}
function winFrame(x, title, col) {
  x.fillStyle = '#5d7fb0'; x.fillRect(0, 0, W, H);
  x.fillStyle = col; x.fillRect(0, 0, W, 34);
  x.fillStyle = '#fff'; x.font = '600 14px ' + FONT; x.fillText(title, 16, 22);
  x.fillText('—    ☐    ✕', W - 110, 22);
}
function magnet(x, cx, cy, s) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  x.lineWidth = 34; x.lineCap = 'butt';
  x.strokeStyle = '#D9463B'; x.beginPath(); x.arc(0, 0, 70, Math.PI, 1.5 * Math.PI); x.stroke();
  x.beginPath(); x.moveTo(-70, 0); x.lineTo(-70, 70); x.stroke();
  x.strokeStyle = '#2E68C9'; x.beginPath(); x.arc(0, 0, 70, 1.5 * Math.PI, 2 * Math.PI); x.stroke();
  x.beginPath(); x.moveTo(70, 0); x.lineTo(70, 70); x.stroke();
  x.fillStyle = '#ddd'; x.fillRect(-87, 70, 34, 26); x.fillRect(53, 70, 34, 26);
  x.fillStyle = '#fff'; x.font = '800 22px ' + FONT; x.textAlign = 'center'; x.fillText('N', -70, 40); x.fillText('S', 70, 40);
  x.strokeStyle = '#8a929e'; x.lineWidth = 4;
  [[-70, 112], [-62, 140], [70, 114], [80, 142], [72, 168]].forEach(([a, b], i) => { x.save(); x.translate(a, b); x.rotate(i % 2 ? .5 : -.3); rr(x, -9, -16, 18, 32, 8); x.stroke(); x.restore(); });
  x.restore(); x.textAlign = 'left';
}
function slide(x) {
  winFrame(x, '수업 슬라이드 — 3학년 과학 · 자석의 이용', '#B7472A');
  x.fillStyle = '#e9e5df'; x.fillRect(0, 34, W, H - 78);
  x.fillStyle = '#fff'; x.fillRect(110, 58, W - 220, H - 120);
  x.fillStyle = '#B7472A'; x.fillRect(110, 58, W - 220, 8);
  x.fillStyle = '#1d2433'; x.font = '800 38px ' + FONT; x.fillText('자석에 붙는 물체를 찾아봐요', 160, 128);
  x.fillStyle = '#FFF4D6'; rr(x, 160, 150, 560, 46, 10); x.fill();
  x.fillStyle = '#7a4b00'; x.font = '700 20px ' + FONT; x.fillText('학습 문제  자석은 어떤 물체를 끌어당길까요?', 178, 180);
  magnet(x, 330, 300, 1);
  const rows = [['물체', '붙어요?'], ['철 클립', '○'], ['고무지우개', '×'], ['철 못', '○'], ['알루미늄 캔', '×'], ['플라스틱 자', '×']];
  rows.forEach((r, i) => {
    const y = 236 + i * 52;
    x.fillStyle = i ? (i % 2 ? '#f6f8fc' : '#fff') : '#2B4A7C'; x.fillRect(640, y, 420, 52);
    x.strokeStyle = '#d5dbe6'; x.lineWidth = 1; x.strokeRect(640, y, 420, 52);
    x.fillStyle = i ? '#1d2433' : '#fff'; x.font = (i ? '600 ' : '700 ') + '22px ' + FONT;
    x.fillText(r[0], 664, y + 34); x.textAlign = 'center'; x.fillStyle = i ? (r[1] === '○' ? '#1F8060' : '#C0392B') : '#fff'; x.fillText(r[1], 980, y + 34); x.textAlign = 'left';
  });
  x.fillStyle = '#5b6372'; x.font = '500 17px ' + FONT; x.fillText('▶ 철로 만든 물체가 자석에 붙어요.', 160, 610);
  taskbar(x);
}
function doc(x) {
  winFrame(x, '학습지 — 자석 실험 기록.hwpx', '#2B6FD8');
  x.fillStyle = '#dfe3ea'; x.fillRect(0, 34, W, 40); x.fillStyle = '#8b94a3';
  for (let i = 0; i < 14; i++) { rr(x, 16 + i * 40, 44, 28, 20, 4); x.fill(); }
  x.fillStyle = '#c8ced8'; x.fillRect(0, 74, W, H - 118);
  x.fillStyle = '#fff'; x.fillRect(300, 92, 680, H - 150);
  x.fillStyle = '#1d2433'; x.font = '800 26px ' + FONT; x.fillText('자석 실험 기록지', 340, 146);
  x.font = '500 17px ' + FONT; x.fillStyle = '#5b6372'; x.fillText('3학년 (   )반 (   )번 이름 (            )', 340, 178);
  x.font = '700 18px ' + FONT; x.fillStyle = '#1d2433'; x.fillText('1. 자석에 붙는 물체와 붙지 않는 물체를 나누어 써 봅시다.', 340, 226);
  x.strokeStyle = '#9aa3b2'; x.lineWidth = 1.5; x.strokeRect(340, 244, 600, 150); x.beginPath(); x.moveTo(640, 244); x.lineTo(640, 394); x.moveTo(340, 282); x.lineTo(940, 282); x.stroke();
  x.font = '700 16px ' + FONT; x.fillText('붙는 물체', 450, 268); x.fillText('붙지 않는 물체', 735, 268);
  x.fillText('2. 자석에 붙는 물체의 공통점은 무엇인가요?', 340, 438);
  for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(340, 480 + i * 36); x.lineTo(940, 480 + i * 36); x.stroke(); }
  taskbar(x);
}
const screens = {};
function scr(kind) {
  if (!screens[kind]) { const c = document.createElement('canvas'); c.width = W; c.height = H; (kind === 'doc' ? doc : slide)(c.getContext('2d')); screens[kind] = c; }
  return screens[kind];
}
window.__scr = scr;

/* ---------- 화면 공유 흉내: 바탕화면(슬라이드)을 그대로 ---------- */
if (navigator.mediaDevices) {
  navigator.mediaDevices.getDisplayMedia = async () => {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const draw = () => { x.drawImage(scr(window.__deskKind || 'slide'), 0, 0); };
    draw(); setInterval(draw, 200);
    return c.captureStream(10);
  };
}

/* ---------- 맨 위 창 흉내: 바탕화면 위에 떠 있는 창(같은 쪽 안 iframe) ---------- */
let pipBox = null;
const FAKEPIP = {
  requestWindow({ width, height }) {
    if (pipBox) pipBox.__close();
    return new Promise(ok => {
      const box = document.createElement('div'); box.className = 'dm-pip';
      const big = width > 700;
      const fk = Math.min(1, (W - 60) / width, (H - 44 - 40 - 30) / height); const w = Math.round(width * fk), h = Math.round(height * fk);
      box.style.cssText = `width:${w}px;height:${h + 30}px;` + (big ? `left:${Math.round((W - w) / 2)}px;top:${Math.max(10, Math.round((H - 44 - h - 30) / 2))}px` : `right:26px;bottom:62px`);
      box.innerHTML = '<div class="dm-pipt"><span>hongjihee1005.github.io</span><b>✕</b></div>';
      const f = document.createElement('iframe'); f.srcdoc = '<!doctype html><html><head></head><body></body></html>';
      box.appendChild(f); document.body.appendChild(box); pipBox = box;
      f.onload = () => {
        const win = f.contentWindow;
        box.__close = () => { try { win.dispatchEvent(new Event('pagehide')); } catch (e) {} box.remove(); if (pipBox === box) pipBox = null; };
        win.close = box.__close;
        win.resizeTo = (a, b) => { box.style.width = Math.min(a, W - 60) + 'px'; box.style.height = (Math.min(b, H - 44 - 40 - 30) + 30) + 'px'; };
        box.querySelector('b').onclick = box.__close;
        const fw = () => { const r = f.getBoundingClientRect(); return r; };
        win.document.addEventListener('mousemove', e => { const r = fw(); cur(e.clientX + r.left, e.clientY + r.top); }, true);
        win.document.addEventListener('mousedown', e => { const r = fw(); ripple(e.clientX + r.left, e.clientY + r.top); }, true);
        ok(win);
      };
    });
  }
};

Object.defineProperty(window, 'documentPictureInPicture', { value: FAKEPIP, configurable: true, writable: true });
/* ---------- 겹(바탕화면·커서·자막) ---------- */
const css = `
.dm-desk{position:fixed;inset:0;z-index:2147483000;background:#5d7fb0;transition:opacity .35s}
.dm-desk canvas{width:100%;height:100%;display:block}
.dm-desk.off{opacity:0;pointer-events:none}
.dm-snip{position:fixed;inset:0;z-index:2147483100;background:rgba(0,0,0,.42);pointer-events:none}
.dm-snipbox{position:fixed;z-index:2147483101;outline:2px solid #fff;box-shadow:0 0 0 9999px rgba(0,0,0,.42);pointer-events:none}
.dm-snipbar{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:2147483102;background:#f3f3f3;border-radius:8px;padding:6px 10px;display:flex;gap:6px;box-shadow:0 6px 18px rgba(0,0,0,.3)}
.dm-snipbar i{width:30px;height:26px;border-radius:5px;background:#ddd;display:block}.dm-snipbar i:first-child{background:#cfe0fb;outline:1px solid #2B6FD8}
.dm-note{position:fixed;right:18px;bottom:58px;z-index:2147483200;width:330px;background:#f3f3f3;color:#111;border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.35);padding:12px 14px;font:500 14px ${FONT};transition:opacity .3s,transform .3s}
.dm-note b{display:block;font-weight:700;margin-bottom:4px}
.dm-pip{position:fixed;z-index:2147483300;background:#0E131B;border-radius:8px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.25)}
.dm-pipt{height:30px;background:#2b2f36;color:#cfd4dc;font:500 12px ${FONT};display:flex;align-items:center;justify-content:space-between;padding:0 12px}
.dm-pipt b{cursor:pointer;font-weight:600}
.dm-pip iframe{border:0;width:100%;height:calc(100% - 30px);display:block;background:#fff}
.dm-cur{position:fixed;left:0;top:0;z-index:2147483600;pointer-events:none;width:26px;height:26px;transform:translate(-3px,-2px);filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}
.dm-rip{position:fixed;z-index:2147483590;pointer-events:none;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid rgba(43,111,216,.85);animation:dmr .55s ease-out forwards}
@keyframes dmr{from{transform:scale(.3);opacity:1}to{transform:scale(1.3);opacity:0}}
.dm-cap{position:fixed;left:50%;bottom:26px;transform:translate(-50%,10px);z-index:2147483500;max-width:1100px;background:rgba(17,24,39,.88);color:#fff;font:700 25px/1.35 ${FONT};padding:13px 28px;border-radius:14px;opacity:0;transition:opacity .3s,transform .3s;text-align:center;word-break:keep-all;letter-spacing:-.2px}
.dm-cap.on{opacity:1;transform:translate(-50%,0)}
.dm-cap em{font-style:normal;color:#FFD66B}
.dm-key{position:fixed;left:50%;top:40%;transform:translate(-50%,-50%) scale(.9);z-index:2147483550;display:flex;gap:10px;align-items:center;font:800 34px ${FONT};color:#1d2433;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}
.dm-key.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
.dm-key span{background:#fff;border-radius:12px;padding:12px 22px;box-shadow:0 5px 0 #b9c0cc,0 10px 30px rgba(0,0,0,.3)}
.dm-key i{font-style:normal;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.6)}
.dm-title{position:fixed;inset:0;z-index:2147483550;background:#F7F5F0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity .5s;font-family:${FONT}}
.dm-title.off{opacity:0;pointer-events:none}
.dm-title .t1{font:800 64px ${FONT};color:#141A26;letter-spacing:-1px}
.dm-title .t0{font:700 22px ${FONT};color:#2B4A7C;background:#e6ecf6;border-radius:8px;padding:6px 14px}
.dm-title .t2{font:500 27px/1.5 ${FONT};color:#4B5465;text-align:center;word-break:keep-all;max-width:960px}
.dm-title ol{margin:8px 0 0;padding:0;list-style:none;display:flex;gap:14px}
.dm-title li{font:700 21px ${FONT};color:#141A26;background:#fff;border:1px solid #e3e0d8;border-radius:12px;padding:12px 18px}
.dm-title li b{color:#2B6FD8;margin-right:6px}
`;
const ARROW = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 2l15 11.5-6.6 1.1 3.9 7.3-3 1.6-3.9-7.4L4 21z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';
let curEl, capEl, keyEl, titleEl, deskEl;
function cur(x, y) { if (curEl) { curEl.style.left = x + 'px'; curEl.style.top = y + 'px'; } }
function ripple(x, y) { const r = document.createElement('div'); r.className = 'dm-rip'; r.style.left = x + 'px'; r.style.top = y + 'px'; document.body.appendChild(r); setTimeout(() => r.remove(), 700); }
function init() {
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  curEl = document.createElement('div'); curEl.className = 'dm-cur'; curEl.innerHTML = ARROW; document.body.appendChild(curEl); cur(640, 400);
  capEl = document.createElement('div'); capEl.className = 'dm-cap'; document.body.appendChild(capEl);
  keyEl = document.createElement('div'); keyEl.className = 'dm-key'; document.body.appendChild(keyEl);
  titleEl = document.createElement('div'); titleEl.className = 'dm-title off'; document.body.appendChild(titleEl);
  deskEl = document.createElement('div'); deskEl.className = 'dm-desk off'; deskEl.innerHTML = '<canvas width="1280" height="720"></canvas>'; document.body.appendChild(deskEl);
  document.addEventListener('mousemove', e => cur(e.clientX, e.clientY), true);
  document.addEventListener('mousedown', e => ripple(e.clientX, e.clientY), true);
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();

window.__cap = t => { if (!t) { capEl.classList.remove('on'); return; } capEl.innerHTML = t; capEl.classList.add('on'); };
window.__key = t => { if (!t) { keyEl.classList.remove('on'); return; } keyEl.innerHTML = t; keyEl.classList.add('on'); };
window.__title = (h) => { curEl.style.opacity = h ? 0 : 1; if (!h) { titleEl.classList.add('off'); return; } titleEl.innerHTML = h; titleEl.classList.remove('off'); };
window.__desk = kind => {
  if (!kind) { deskEl.classList.add('off'); return; }
  window.__deskKind = kind; deskEl.querySelector('canvas').getContext('2d').drawImage(scr(kind), 0, 0); deskEl.classList.remove('off');
};
/* Win+Shift+S 흉내: 어두워지고 네모를 끌어 고름 → 클립보드에 그림 */
window.__snipStart = () => { const s = document.createElement('div'); s.className = 'dm-snip'; s.id = 'dmSnip'; s.innerHTML = '<div class="dm-snipbar"><i></i><i></i><i></i><i></i></div>'; document.body.appendChild(s); };
window.__snipBox = (x, y, w, h) => {
  let b = document.getElementById('dmSnipB'); const s = document.getElementById('dmSnip');
  if (s) s.style.background = 'transparent';
  if (!b) { b = document.createElement('div'); b.id = 'dmSnipB'; b.className = 'dm-snipbox'; document.body.appendChild(b); }
  Object.assign(b.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
};
window.__snipEnd = async (x, y, w, h, toClip) => {
  ['dmSnip', 'dmSnipB'].forEach(i => { const e = document.getElementById(i); if (e) e.remove(); });
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(scr(window.__deskKind || 'slide'), x, y, w, h, 0, 0, w, h);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  window.__lastSnip = blob;
  if (toClip) await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
  const n = document.createElement('div'); n.className = 'dm-note'; n.innerHTML = '<b>캡처한 화면이 클립보드에 복사됨</b>붙여 넣을 수 있어요.'; document.body.appendChild(n);
  setTimeout(() => { n.style.opacity = 0; setTimeout(() => n.remove(), 400); }, 1600);
};
window.__pasteSnip = () => {
  const dt = new DataTransfer(); dt.items.add(new File([window.__lastSnip], 'snip.png', { type: 'image/png' }));
  const tgt = (pipBox && pipBox.querySelector('iframe').contentDocument) || document;
  tgt.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
};
window.__pipFrame = () => pipBox && pipBox.querySelector('iframe');
})();
