/* 화면마다 다른 짜임(look.css)을 돕는 곳: 지금 무슨 화면인지 .sh-stage[data-scr]에 적고, 떠 있는 창(--fit)이 가린 만큼 카메라를 비켜 줌 */
const K = [['.hm', 'home'], ['.sj-ln', 'learn'], ['.sj-od', 'order'], ['.sj-qz', 'quiz'], ['.sj-bk,.tw-bk,.tr-bk', 'book'], ['.tr-q', 'quest'], ['.tr-tn', 'turn'], ['.tw-wk', 'walk'], ['.tw-tk', 'chat'], ['.oc-seas', 'seas'], ['[data-a=sub]', 'hub'], ['.oc-shop', 'deco'], ['.oc-mv', 'card'], ['[data-a=lv]', 'lv'], ['.oc-ch,.mn-ch', 'ch'], ['.sh-keys', 'pad'], ['.sh-bx', 'pack'], ['.sd-ls,.br-ls', 'list'], ['.sd-bk', 'bk'], ['.sd-sk', 'write'], ['.sh-sum', 'change'], ['.sh-have', 'pick'], ['.sh-two', 'two'], ['.sh-book', 'end'], ['.mn-rl', 'rocks'], ['[data-a=sem],[data-a=hsem],.mn-lb,[data-a=goal]', 'set'], ['.mn-end', 'end'], ['#mnBoard', 'board'], ['.sd-tl,.sd-ca,.sd-cb,.br-c3,.br-f,.br-s', 'ask'], ['.sd-top,.sd-ask', 'face'], ['.mn-hit', 'hit']];
let T = [0, 0, 0, 0], C = null, last = 0;
const st = document.getElementById('shStage'), pn = document.getElementById('shPanel'), vw = document.getElementById('shView');
function look() {
  const s = (K.find(([q]) => pn.querySelector(q)) || [0, 'msg'])[1]; if (st.dataset.scr !== s) { st.dataset.scr = s; window.BRK && window.BRK.redo() }
  const f = getComputedStyle(pn).getPropertyValue('--fit').trim(), v = vw.getBoundingClientRect(), p = pn.getBoundingClientRect(); let n = [0, 0, 0, 0];
  if (f === 'right') n[2] = v.right - p.left; if (f === 'left') n[0] = p.right - v.left; if (f === 'bottom') n[3] = v.bottom - p.top;
  if (f === 'split') { const a = pn.querySelector('.mn-ask'), c = pn.querySelector('.oc-ch,.mn-ch'); if (a) n[1] = a.getBoundingClientRect().bottom - v.top; if (c) n[3] = v.bottom - c.getBoundingClientRect().top }
  n = n.map((x, i) => Math.round(Math.max(0, Math.min(x, (i % 2 ? v.height : v.width) * .72)))); if (n.join() === T.join()) return; T = n; ['l', 't', 'r', 'b'].forEach((k, i) => vw.style.setProperty('--p' + k, n[i] + 'px'))
}
new MutationObserver(look).observe(pn, { childList: true, subtree: true }); new ResizeObserver(look).observe(pn); new ResizeObserver(look).observe(vw); new MutationObserver(look).observe(st, { attributes: true, attributeFilter: ['class', 'data-scr'] }); look();
/* 그릴 때마다 부름: 빈 자리의 가로세로 비율을 돌려줌 */
export function FR(cam) {
  const t = performance.now(), k = 1 - Math.exp(-Math.min(.1, (t - last) / 1000) * 6), w = vw.clientWidth, h = vw.clientHeight; last = t; C = C && !matchMedia('(prefers-reduced-motion:reduce)').matches ? C.map((x, i) => Math.abs(T[i] - x) < .5 ? T[i] : x + (T[i] - x) * k) : T.slice(); if (!w || !h) return cam.aspect;
  const [l, u, r, b] = C, fw = Math.max(60, w - l - r), fh = Math.max(60, h - u - b); if (l || u || r || b) cam.setViewOffset(fw, fh, -l, -u, w, h); else { if (cam.view) cam.clearViewOffset(); cam.aspect = w / h } return fw / fh
}
