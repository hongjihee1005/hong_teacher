/* 코딩 — 명령 실행(run)·같은 그림인지(same)·그리기 도우미. 메뉴와 미션 화면이 함께 씀 */
var CD = (function () {
  'use strict';
  var KEY = 'hj-coding-v1';
  /* 명령 목록 → 선분 segs [x1,y1,x2,y2,색]·움직임 path {x,y,h,seg,at(몇째 명령)} */
  function run(p, start) {
    var x = start[0], y = start[1], h = start[2], pen = true, col = 0, S = [], P = [], L = [], i = 0, n = 0;
    while (i < p.length) {
      if (++n > 6000) return { err: '명령이 너무 많아요. 반복 수를 줄여 보세요.' }; var b = p[i], k = b[0], v = +b[1];
      if (k === 'rep') { L.push({ at: i, left: v }); i++; continue }
      if (k === 'end') { var q = L[L.length - 1]; if (--q.left > 0) i = q.at + 1; else { L.pop(); i++ } continue }
      if (k === 'fd' || k === 'bk') { var s = k === 'fd' ? v : -v, r = h * Math.PI / 180, a = x + s * Math.sin(r), c = y - s * Math.cos(r); if (pen) S.push([x, y, a, c, col]); x = a; y = c; P.push({ x: x, y: y, h: h, seg: pen ? S.length - 1 : -1, at: i }) }
      else if (k === 'rt' || k === 'lt') { h += k === 'rt' ? v : -v; P.push({ x: x, y: y, h: h, seg: -1, at: i, turn: k === 'rt' ? v : -v }) }
      else if (k === 'pu') pen = false; else if (k === 'pd') pen = true; else if (k === 'col') col = v; i++;
    } return { segs: S, path: P };
  }
  function pts(S) { var o = []; S.forEach(function (s) { var n = Math.max(1, Math.ceil(Math.hypot(s[2] - s[0], s[3] - s[1]) / 4)); for (var i = 0; i <= n; i++)o.push([s[0] + (s[2] - s[0]) * i / n, s[1] + (s[3] - s[1]) * i / n]) }); return o }
  function near(p, S) { return S.some(function (s) { var dx = s[2] - s[0], dy = s[3] - s[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((p[0] - s[0]) * dx + (p[1] - s[1]) * dy) / L)) : 0; return Math.hypot(p[0] - s[0] - t * dx, p[1] - s[1] - t * dy) <= 3 }) }
  function same(a, b) { return !!a.length && pts(b).every(function (p) { return near(p, a) }) && pts(a).every(function (p) { return near(p, b) }) }
  function box(L) { var b = [1e9, 1e9, -1e9, -1e9]; L.forEach(function (S) { S.forEach(function (s) { for (var i = 0; i < 4; i += 2) { b[0] = Math.min(b[0], s[i]); b[2] = Math.max(b[2], s[i]); b[1] = Math.min(b[1], s[i + 1]); b[3] = Math.max(b[3], s[i + 1]) } }) }); return b }
  /* 그림을 칸(x,y,w,h)에 맞추기: 배율과 자리. min보다 작은 그림은 더 키우지 않음 */
  function fit(b, x, y, w, h, min) { var bw = Math.max(b[2] - b[0], min || 1), bh = Math.max(b[3] - b[1], min || 1), z = Math.min(w / bw, h / bh); return { z: z, x: x + w / 2 - (b[0] + b[2]) / 2 * z, y: y + h / 2 - (b[1] + b[3]) / 2 * z } }
  function map(S, v) { return S.map(function (s) { return [s[0] * v.z + v.x, s[1] * v.z + v.y, s[2] * v.z + v.x, s[3] * v.z + v.y, s[4]] }) }
  function dots(c, S, col, w, und) { if (und) dots(c, S, und, w * 1.7, null, w * 2.6); c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.setLineDash([.1, arguments[5] || w * 2.6]); c.beginPath(); S.forEach(function (s) { c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]) }); c.stroke(); c.restore() }
  var IM = {}; function img(k, s, f) { if (IM[k]) { if (IM[k].ok) f(IM[k]); else IM[k].q.push(f); return } var i = IM[k] = new Image(); i.q = [f]; i.onload = function () { i.ok = 1; i.q.forEach(function (g) { g(i) }) }; i.src = 'data:image/svg+xml,' + encodeURIComponent(s) }
  function bg(p, f, plain) { img((plain ? 'm' : 'b') + p, PL[p].bg(plain), f) } function car(p, f) { img('c' + p, PL.carSvg(p), f) }
  /* 배경을 꽉 차게(오른쪽 위 물건이 보이게 맞춤, 하늘은 아래 마을이 보이게) */
  function paint(c, i, p, w, h) { var z = Math.max(w / 1600, h / 900); c.drawImage(i, w - 1600 * z, p === 'sky' ? h - 900 * z : 0, 1600 * z, 900 * z) }
  function drive(c, i, p, x, y, h, s) { c.save(); c.translate(x, y); c.rotate(h * Math.PI / 180); c.shadowColor = PL[p].sh; c.shadowBlur = s * .07; c.shadowOffsetX = s * (p === 'sky' ? .16 : .04); c.shadowOffsetY = s * (p === 'sky' ? .24 : .08); c.drawImage(i, -s / 2, -s / 2, s, s); c.restore() }
  function size(cv, w, h) { var d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(w * d); cv.height = Math.round(h * d); var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return c }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { return {} } } function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)) } catch (e) {} }
  function count(p) { return p.filter(function (b) { return b[0] !== 'end' }).length }
  document.querySelectorAll('[data-pl]').forEach(function (b) { b.insertAdjacentHTML('afterbegin', PL.carSvg(b.dataset.pl).replace('width="280" height="280"', 'aria-hidden="true"')) });
  return { run: run, same: same, box: box, fit: fit, map: map, dots: dots, bg: bg, car: car, paint: paint, drive: drive, size: size, load: load, save: save, count: count };
})();
