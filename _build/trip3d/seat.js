/* 말 고르기(2026-12-25 선생님 요청: 언제나 같은 말로 시작하던 것) — 말판 놀이 일곱 가지가 함께 씀.
   고른 차례대로 TEAM과 말 묶음(PC 등, TEAM 차례로 만든 것)의 자리를 함께 바꾸므로 놀이 코드는 t.i(차례 번호)를 그대로 쓰면 됨. TEAM[i][3] = 처음 번호(말소리 t0~t11).
   누구와(2026-12-25 선생님 요청): db.w 1 혼자 · 2 여러 명(db.np명, 직접 씀) · 3 팀(db.nt팀, 고름) → norm이 db.n(1이면 혼자, 아니면 말 수)을 맞춤 */
import * as THREE from 'three';
import { person } from '../shop3d/human.js';
import { TEAM } from './board.js';
TEAM.forEach((t, i) => t[3] = i);
export const MAX = TEAM.length;
export function norm(db) { const c = v => (v = Math.round(+v), v >= 2 ? Math.min(v, MAX) : 4); if (![1, 2, 3].includes(db.w)) { /* 예전 저장(2~4모둠) */ db.w = db.n > 1 ? 3 : 1; if (db.n > 1) db.nt = db.n } db.np = c(db.np); db.nt = c(db.nt); db.n = [1, db.np, db.nt][db.w - 1]; if (!db.mv || ![0, 1, 2].includes(db.m)) { db.m = 0; db.mv = 1 } return db }
/* 혼자일 때 함께할 컴퓨터 수 db.m(0이면 정말 혼자, 2026-12-26 선생님 요청). 처음 값은 0 '없음', 예전에 저장된 '두 명'도 한 번 0으로 되돌림(db.mv). 컴퓨터 상대가 있는 놀이만 whoPick(db, 1). 말 수는 count(db), 혼자 고르는 화면의 설명은 alone(db) */
export const count = db => db.n === 1 ? 1 + db.m : db.n, alone = db => db.m ? '' : '고른 말로 혼자 해요.';
/* i번째 차례의 이름 */
export const who = (db, i) => db.w === 2 ? `${i + 1}번째 친구` : `${i + 1}팀`;
/* k번째(0부터)를 per개씩 여러 줄로 세울 때의 자리 [가로, 줄] */
export const rows = (k, n, per, dx, dz) => { const r = Math.floor(k / per), R = Math.ceil(n / per), m = r < R - 1 ? per : n - per * r; return [(k % per - (m - 1) / 2) * dx, r * dz] };
/* 첫 화면의 '누구와'. 숫자를 쓰는 동안 화면을 다시 그리지 않고 그 자리에서만 바꿈 */
export const whoPick = (db, ai) => { const on = i => db.w === i, b = (i, t) => `<button type="button" data-w="${i}" aria-pressed="${on(i)}">${t}</button>`, k = (i, c, h) => `<div class="tr-k ${c} ${on(i) ? 'on' : ''}" data-k="${i}">${h}</div>`; return `<fieldset class="tr-g tr-who"><legend>누구와</legend><div class="tr-ws">${k(1, 'a', b(1, '혼자'))}${k(2, 'p', `${b(2, '여러 명')}<button type="button" class="s" data-d="-1" aria-label="한 명 줄이기">−</button><input type="number" inputmode="numeric" min="2" max="${MAX}" value="${db.np}" aria-label="사람 수"><button type="button" class="s" data-d="1" aria-label="한 명 늘리기">+</button><span>명</span>`)}${k(3, 't', `${b(3, '팀')}<select aria-label="팀 수">${Array.from({ length: MAX - 1 }, (_, i) => `<option ${i + 2 === db.nt ? 'selected' : ''}>${i + 2}</option>`).join('')}</select><span>팀</span>`)}<p class="tr-wn" role="status"></p></div></fieldset>${ai ? `<fieldset class="tr-g tr-ais"><legend>컴퓨터</legend>${['없음', '한 명', '두 명'].map((t, i) => `<button type="button" data-m="${i}" aria-pressed="${db.m === i}">${t}</button>`).join('')}</fieldset>` : ''}` };
export function whoBind(panel, db, save, pop) {
  const set = (w, msg = '') => { db.w = w; norm(db); save(); const F = panel.querySelector('.tr-who'); if (!F) return; F.querySelectorAll('.tr-k').forEach(e => { const on = +e.dataset.k === w; e.classList.toggle('on', on); e.querySelector('[data-w]').setAttribute('aria-pressed', on) }); F.querySelector('.tr-wn').textContent = msg }, over = `한 번에 ${MAX}명까지 할 수 있어요. 더 많으면 팀으로 나눠 주세요.`;
  panel.addEventListener('click', e => { const b = e.target.closest('.tr-who button'); if (!b) return; pop(); if (b.dataset.w) return set(+b.dataset.w); const v = db.np + +b.dataset.d; db.np = Math.max(2, Math.min(MAX, v)); panel.querySelector('.tr-who input').value = db.np; set(2, v > MAX ? over : '') });
  panel.addEventListener('click', e => { const b = e.target.closest('.tr-ais button'); if (!b) return; pop(); db.m = +b.dataset.m; save(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)) });
  panel.addEventListener('focusin', e => { if (e.target.matches('.tr-who input')) { e.target.select(); set(2) } });
  panel.addEventListener('input', e => { const x = e.target; if (x.matches('.tr-who select')) { db.nt = +x.value; set(3) } else if (x.matches('.tr-who input')) { const v = Math.floor(+x.value); if (v >= 2) db.np = v; set(2, v > MAX ? over : '') } });
  panel.addEventListener('change', e => { if (e.target.matches('.tr-who input')) { const v = Math.floor(+e.target.value); if (e.target.value !== '' && v < 2) db.np = 2; norm(db); save(); e.target.value = db.np } });
  panel.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.tr-who input')) e.target.blur() }) }
let PIC = null;
/* 단추에 넣을 사람 그림: 한 번만 찍어 둠. 안 되면 색 동그라미만 */
function pics() { if (PIC) return PIC; PIC = {}; try { const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), s = new THREE.Scene(), c = new THREE.PerspectiveCamera(24, 1, .1, 60); r.setSize(200, 200, false); r.toneMapping = THREE.NoToneMapping; const l = new THREE.DirectionalLight(0xfff1dc, 1.7); l.position.set(-3, 6, 8); s.add(new THREE.HemisphereLight(0xffffff, 0xe0cdb4, 1.9), l); TEAM.forEach(t => { const b = person(t[0]); s.add(b); b.updateMatrixWorld(true); const x = new THREE.Box3().setFromObject(b), h = x.max.y - x.min.y, m = x.max.y - h * .5; c.position.set(0, m + h * .12, h * 2.75); c.lookAt(0, m, 0); r.render(s, c); PIC[t[3]] = r.domElement.toDataURL('image/png'); s.remove(b) }); r.dispose(); r.forceContextLoss() } catch (e) { console.warn(e) } return PIC }
/* n 고를 수, name(i) 차례 이름(혼자면 ''), packs 함께 자리를 바꿀 묶음들, ui {show, btn, act(함수), pop}, done 다 고른 뒤 */
export function seat(n, name, packs, ui, done) {
  const P = pics(), L = TEAM.slice().sort((a, b) => a[3] - b[3]), got = [];
  const end = () => { const rest = L.map(t => t[3]).filter(k => !got.includes(k)), at = [...got, ...rest].map(k => TEAM.findIndex(t => t[3] === k));[TEAM, ...packs].forEach(a => { const c = at.map(i => a[i]); c.forEach((v, i) => a[i] = v) }); done() };
  const draw = () => { const w = name(got.length); ui.show(`<div class="hm tr-s"><div class="tr-h"><h2>${w ? w + (/(친구|팀)$/.test(w) ? ',' : '') + '<br>' : ''}말을 골라요</h2><p>${n > 1 ? '먼저 고른 말부터 차례대로 움직여요.' : ui.sub || '고른 말이 맨 먼저 움직여요.'}</p></div><div class="tr-o"><div class="tr-sl">${L.map(t => { const g = got.indexOf(t[3]); return `<button type="button" data-a="p" data-i="${t[3]}" style="--c:#${t[2].toString(16).padStart(6, '0')}" ${g < 0 ? '' : 'disabled'}>${P[t[3]] ? `<img src="${P[t[3]]}" alt="" width="84" height="84">` : '<i></i>'}<b>${t[1]}</b>${g < 0 ? '' : `<small>${name(g)}</small>`}</button>` }).join('')}</div>${got.length || n > 2 ? `<div class="sh-row">${got.length ? ui.btn('un', '다시 고르기') : ''}${n > 2 ? ui.btn('au', '나머지는 저절로') : ''}</div>` : ''}</div></div>`);
    ui.act((k, i) => { if (k === 'un') { ui.pop(); got.length = 0; return draw() } if (k === 'au') { ui.pop(); const R = L.map(t => t[3]).filter(x => !got.includes(x)); while (got.length < n && R.length) got.push(R.splice(Math.floor(Math.random() * R.length), 1)[0]); return end() } if (k !== 'p' || got.includes(i)) return; ui.pop(); got.push(i); /* 하나만 남으면 저절로 */ if (got.length >= n || got.length === MAX - 1) end(); else draw() }) };
  draw() }
