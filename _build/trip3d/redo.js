/* 놓친 문제 다시 풀기(2026-12-26 선생님 요청): 판이 끝난 뒤 틀린 것을 맞힐 때까지. 말판 놀이들이 함께 씀.
   redo(L, {dir, show, btn, act(f), ok(), no(), good(key), win(), home(), re(), at(문제) 새 문제마다(없어도 됨)}) — dir 폴더 이름(배움 노트), L = [{key, top 머리, q 물음 html, a 답, o 다른 보기, e 풀이, w {고른 보기: 그 답에 맞춘 말}, h 실마리}]
   처음 틀리면 답을 말하지 않고 w와 실마리(h, 없으면 풀이에서 답 낱말을 가린 글)만 보여 줌 */
import { lnote } from './lnote.js';
/* 풀이에서 답을 가림: 답 글 전체와 그 안의 두 글자 넘는 낱말, 괄호 속 수는 그대로 */
export const veil = (e, a) => { let t = String(e || ''); const P = [a, ...String(a).split(/[\s,·→]+/)].filter(w => w.length > 1).sort((x, y) => y.length - x.length); P.forEach(w => t = t.split(w).join('○○')); return t.replace(/○○([\s,·→]*○○)+/g, '○○') };
export function redo(L, h) {
  L = L.slice(); const N = L.length; let one = 0, slow = [], seen = {}, x = null, o = [], off = [], done = 0;
  const mix = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]);
  const draw = (m = '', c = '') => {
    h.show(`<div class="tr-q rd-q" style="--c:#2B4A7A"><header><span>다시 풀기</span><small>${x.top ? x.top + ', ' : ''}${L.length}개 남음</small></header><div class="tr-b rd-b">${x.q}</div><div class="tr-c">${o.map((v, i) => `<button type="button" data-a="rp" data-i="${i}" ${done || off.includes(i) ? 'disabled' : ''} class="${done && v === x.a ? 'ok' : off.includes(i) ? 'no' : ''}">${v}</button>`).join('')}</div>${m ? `<div class="tr-w ${c}" role="status">${m}</div>` : ''}${done ? `<div class="sh-row">${h.btn('rn', L.length > 1 || off.length ? '이어서' : '다시 풀기 마치기', 'go')}</div>` : ''}</div>`);
    h.act((k, i) => { if (k === 'rn') return next(); if (k !== 'rp' || done || off.includes(+i)) return; if (o[i] === x.a) { done = 1; if (!off.length) one++; h.ok(); if (!off.length) h.good(x.key); draw(`<b>맞았어요!</b> ${x.e || ''}`, 'ok') } else { off.push(+i); h.no(); if (off.length >= o.length - 1) { done = 1; draw(`<b>답은 이것이에요.</b> ${x.e || ''}<br>조금 뒤에 한 번 더 풀어요.`, 'no') } else { const w = (x.w || {})[o[i]], t = x.h ?? veil(x.e, x.a); draw(`<b>아직 아니에요.</b>${w ? ' ' + w : ''}${t ? `<br><b>실마리</b> ${t}` : ''}`, 'no') } } })
  };
  /* 틀렸던 것은 맨 뒤로 돌려 한 번 더(남은 것이 그것뿐이면 바로) */
  const next = () => { if (off.length && !slow.includes(x)) slow.push(x); const again = off.length && (seen[x.key] = (seen[x.key] || 0) + 1) < 4; L.shift(); if (again) L.push(x); if (!L.length) return end(); go() };
  const end = () => { h.win(); h.show(`<div class="mn-end tr-e"><h2>놓친 것을 다시 풀었어요</h2><p>${N}개 가운데 ${one}개를 다시 풀 때 바로 맞혔어요.</p>${slow.length ? `<h3>한 번 더 떠올려 봐요</h3><ul class="br-re">${slow.slice(-4).map(v => `<li><b>${v.a}</b></li>`).join('')}</ul>` : ''}<div class="sh-row">${h.btn('home', '처음으로')}${h.btn('re', '한 판 더', 'go')}</div></div>`); if (h.dir) lnote(document.querySelector('#shPanel .mn-end'), h.dir); h.act(k => k === 're' ? h.re() : h.home()) };
  const go = () => { x = L[0]; o = mix([x.a, ...x.o]); off = []; done = 0; h.at && h.at(x); draw() };
  go();
}
