/* 놓친 문제 다시 풀기(2026-12-26 선생님 요청): 판이 끝난 뒤 틀린 것을 맞힐 때까지. 말판 놀이들이 함께 씀.
   redo(L, {show, btn, act(f), ok(), no(), good(key), win(), home(), re()}) — L = [{key, top 머리, q 물음 html, a 답, o 다른 보기, e 풀이}] */
export function redo(L, h) {
  L = L.slice(); const N = L.length; let one = 0, seen = {}, x = null, o = [], off = [], done = 0;
  const mix = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]);
  const draw = (m = '', c = '') => {
    h.show(`<div class="tr-q rd-q" style="--c:#2B4A7A"><header><span>다시 풀기</span><small>${x.top ? x.top + ', ' : ''}${L.length}개 남음</small></header><div class="tr-b rd-b">${x.q}</div><div class="tr-c">${o.map((v, i) => `<button type="button" data-a="rp" data-i="${i}" ${done || off.includes(i) ? 'disabled' : ''} class="${done && v === x.a ? 'ok' : off.includes(i) ? 'no' : ''}">${v}</button>`).join('')}</div>${m ? `<div class="tr-w ${c}" role="status">${m}</div>` : ''}${done ? `<div class="sh-row">${h.btn('rn', L.length > 1 || off.length ? '이어서' : '다시 풀기 마치기', 'go')}</div>` : ''}</div>`);
    h.act((k, i) => { if (k === 'rn') return next(); if (k !== 'rp' || done || off.includes(+i)) return; if (o[i] === x.a) { done = 1; if (!off.length) one++; h.ok(); if (!off.length) h.good(x.key); draw(`<b>맞았어요!</b> ${x.e || ''}`, 'ok') } else { off.push(+i); h.no(); if (off.length >= o.length - 1) { done = 1; draw(`<b>답은 이것이에요.</b> ${x.e || ''} 조금 뒤에 한 번 더 풀어요.`, 'no') } else draw('아직 아니에요. 물음을 다시 읽어 봐요.', 'no') } })
  };
  /* 틀렸던 것은 맨 뒤로 돌려 한 번 더(남은 것이 그것뿐이면 바로) */
  const next = () => { const again = off.length && (seen[x.key] = (seen[x.key] || 0) + 1) < 4; L.shift(); if (again) L.push(x); if (!L.length) return end(); go() };
  const end = () => { h.win(); h.show(`<div class="mn-end tr-e"><h2>놓친 것을 다시 풀었어요</h2><p>${N}개 가운데 ${one}개를 다시 풀 때 바로 맞혔어요.</p><div class="sh-row">${h.btn('home', '처음으로')}${h.btn('re', '한 판 더', 'go')}</div></div>`); h.act(k => k === 're' ? h.re() : h.home()) };
  const go = () => { x = L[0]; o = mix([x.a, ...x.o]); off = []; done = 0; draw() };
  go();
}
