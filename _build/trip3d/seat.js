/* 말 고르기(2026-12-25 선생님 요청: 언제나 토끼로 시작하던 것) — 말판 놀이 일곱 가지가 함께 씀.
   고른 차례대로 TEAM과 말 묶음(PC 등, TEAM 차례로 만든 것)의 자리를 함께 바꾸므로 놀이 코드는 t.i(차례 번호)를 그대로 쓰면 됨. TEAM[i][3] = 처음 번호(말소리 t0~t3) */
import * as THREE from 'three';
import { person } from '../shop3d/goods.js';
import { TEAM } from './board.js';
TEAM.forEach((t, i) => t[3] = i);
let PIC = null;
/* 단추에 넣을 동물 그림: 한 번만 찍어 둠. 안 되면 색 동그라미만 */
function pics() { if (PIC) return PIC; PIC = {}; try { const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), s = new THREE.Scene(), c = new THREE.PerspectiveCamera(24, 1, .1, 60); r.setSize(200, 200, false); r.toneMapping = THREE.NoToneMapping; const l = new THREE.DirectionalLight(0xfff1dc, 1.7); l.position.set(-3, 6, 8); s.add(new THREE.HemisphereLight(0xffffff, 0xe0cdb4, 1.9), l); TEAM.forEach(t => { const b = person(t[0]); s.add(b); b.updateMatrixWorld(true); const x = new THREE.Box3().setFromObject(b), h = x.max.y - x.min.y, m = x.max.y - h * .5; c.position.set(0, m + h * .12, h * 2.75); c.lookAt(0, m, 0); r.render(s, c); PIC[t[3]] = r.domElement.toDataURL('image/png'); s.remove(b) }); r.dispose(); r.forceContextLoss() } catch (e) { console.warn(e) } return PIC }
/* n 고를 수, name(i) 차례 이름(혼자면 ''), packs 함께 자리를 바꿀 묶음들, ui {show, btn, act(함수), pop}, done 다 고른 뒤 */
export function seat(n, name, packs, ui, done) {
  const P = pics(), L = TEAM.slice().sort((a, b) => a[3] - b[3]), got = [];
  const end = () => { const rest = L.map(t => t[3]).filter(k => !got.includes(k)), at = [...got, ...rest].map(k => TEAM.findIndex(t => t[3] === k));[TEAM, ...packs].forEach(a => { const c = at.map(i => a[i]); c.forEach((v, i) => a[i] = v) }); done() };
  const draw = () => { const w = name(got.length); ui.show(`<div class="hm tr-s"><div class="tr-h"><h2>${w ? w + (w.endsWith('모둠') ? ',' : '') + '<br>' : ''}말을 골라요</h2><p>${n > 1 ? '먼저 고른 말부터 차례대로 움직여요.' : '고른 말이 맨 먼저 움직여요.'}</p></div><div class="tr-o"><div class="tr-sl">${L.map(t => { const g = got.indexOf(t[3]); return `<button type="button" data-a="p" data-i="${t[3]}" style="--c:#${t[2].toString(16).padStart(6, '0')}" ${g < 0 ? '' : 'disabled'}>${P[t[3]] ? `<img src="${P[t[3]]}" alt="" width="84" height="84">` : '<i></i>'}<b>${t[1]}</b>${g < 0 ? '' : `<small>${name(g)}</small>`}</button>` }).join('')}</div>${got.length ? `<div class="sh-row">${ui.btn('un', '다시 고르기')}</div>` : ''}</div></div>`);
    ui.act((k, i) => { if (k === 'un') { ui.pop(); got.length = 0; return draw() } if (k !== 'p' || got.includes(i)) return; ui.pop(); got.push(i); /* 넷 가운데 셋을 고르면 남은 하나는 저절로 */ if (got.length >= n || got.length === 3) end(); else draw() }) };
  draw() }
