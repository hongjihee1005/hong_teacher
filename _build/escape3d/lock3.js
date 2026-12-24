/* 자물쇠 모양과 여는 방법(2026-12-24 선생님 '자물쇠 부분 디자인이 다 똑같은거 같은데'). 여는 방법 일곱 가지 × 방마다 다른 모양 31가지. 정답 판정은 2D판 그대로, 여기는 숫자를 고르는 화면만
   tap 그림 눌러 넘기기 · wheel 번호 통 · side 옆으로 · knob 눌러 돌리기 · slide 밀기 · pad 숫자판 · tube 눌러 채우기. 단추가 많아 보이지 않게 숫자 하나에 누를 곳은 한두 개만(2026-12-24 선생님 '버튼들이 너무 많지 않아?') */
var LK3 = (function () {
  function P(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x ? ' ' + x : '') + '/>' } function C(x, y, r, f, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (k ? ' ' + k : '') + '/>' }
  function ring(n, f) { for (var i = 0, h = ''; i < n; i++) h += '<g transform="rotate(' + i * 360 / n + ' 50 50)">' + f(i) + '</g>'; return h }
  var K = {
    aquarium: ['tap', P('M36 92h28l-3-13H39Z', '#e98a6b') + P('M50 6C20 8 0 34 6 56c4 16 20 26 34 28h20c14-2 30-12 34-28C100 34 80 8 50 6Z', '#ffc2a6') + P('M50 8v74M30 14l12 68M70 14 58 82M13 32l24 49M87 32 63 81', 'none', 'stroke="#e98a6b" stroke-width="3"') + C(50, 46, 25, '#fff6ee')],
    bakery: ['tap', P('M12 42C-4 6 104 6 88 42l-2 48H14Z', '#b8702c') + P('M20 42C8 16 92 16 80 42l-2 41H22Z', '#fff0cf')],
    candy: ['tap', P('M26 50 0 26v48ZM74 50l26-24v48Z', '#ffa9c1') + P('M14 38v24M86 38v24', 'none', 'stroke="#e5587d" stroke-width="4"') + C(50, 50, 35, '#e5587d') + P('M50 15a35 35 0 0 1 30 17L62 44M20 68a35 35 0 0 0 30 17V68', '#fff', 'opacity=".45"') + C(50, 50, 24, '#fff')],
    'dino-low': ['tap', P('M50 4C74 4 90 40 90 62a40 34 0 0 1-80 0C10 40 26 4 50 4Z', '#fff3cf', 'stroke="#c9a85c" stroke-width="4"') + C(28, 34, 6, '#8cc873') + C(70, 26, 7, '#8cc873') + C(80, 62, 6, '#f2a65a') + C(20, 66, 6, '#f2a65a') + P('M14 76l12-8 10 9 13-9 12 9 11-9 14 8', 'none', 'stroke="#b08b3c" stroke-width="3"')],
    farm: ['tap', P('M50 22c2-10 8-16 16-18', 'none', 'stroke="#6b3f1c" stroke-width="6" stroke-linecap="round"') + P('M60 14c8-12 24-10 28-6-6 12-18 14-28 6Z', '#3f9a4a') + P('M50 24C30 10 6 24 8 54c2 26 20 42 32 42 6 0 6-3 10-3s4 3 10 3c12 0 30-16 32-42 2-30-22-44-42-30Z', '#cf2f23') + C(50, 58, 25, '#fff6e2')],
    greenhouse: ['tap', ring(6, function (i) { return '<ellipse cx="50" cy="22" rx="17" ry="21" fill="' + (i % 2 ? '#f4a6c0' : '#ee86a8') + '"/>' }) + C(50, 50, 26, '#fff4c4', 'stroke="#e0b23c" stroke-width="4"')],
    library: ['tap', P('M12 8h70a6 6 0 0 1 6 6v78H18a8 8 0 0 1-6-8Z', '#a5291c') + P('M20 80h68v12H20a6 6 0 0 1 0-12Z', '#fff7e0') + P('M20 86h68', 'none', 'stroke="#c9b27a" stroke-width="2"') + P('M30 20h46v44H30Z', '#fff3d2') + P('M66 80h10v18l-5-5-5 5Z', '#e0b23c') + P('M20 8v70', 'none', 'stroke="#7c1a10" stroke-width="3"')],
    'park-low': ['tap', P('M50 82c-6 6 6 10 0 18', 'none', 'stroke="#8a5a00" stroke-width="3"') + P('M50 2c26 0 42 20 42 40 0 22-24 38-38 42l5 7H41l5-7C32 80 8 64 8 42 8 22 24 2 50 2Z', 'var(--q)') + C(50, 42, 25, '#fff') + P('M20 30c3-9 8-14 15-17', 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"')],
    'pirate-low': ['tap', C(50, 50, 47, '#fff', 'stroke="#c23b22" stroke-width="2"') + ring(4, function () { return P('M35 5a47 47 0 0 1 30 0l-7 20a26 26 0 0 0-16 0Z', '#e4573d') }) + C(50, 50, 27, '#dff2fb', 'stroke="#1c4f7c" stroke-width="3"')],
    station: ['tap', '<rect x="6" y="6" width="88" height="88" rx="8" fill="#0b0e11"/><rect x="12" y="11" width="76" height="37" rx="4" fill="#2f3841"/><rect x="12" y="52" width="76" height="37" rx="4" fill="#262d35"/><rect x="2" y="42" width="8" height="16" rx="3" fill="#7f8b99"/><rect x="90" y="42" width="8" height="16" rx="3" fill="#7f8b99"/>'],
    castle: ['wheel'], circus: ['wheel'], 'pirate-mid': ['wheel'], airport: ['side'], camp: ['side'], museum: ['side'], zoo: ['side'],
    detective: ['knob', C(50, 50, 48, '#3a3d42') + C(50, 50, 44, '#d5d8dc') + ring(40, function (i) { return P('M49 7h2v' + (i % 4 ? 5 : 10) + 'h-2Z', '#22262b') }) + C(50, 50, 30, '#22262b'), P('M50 22l6 10H44Z', '#ff5a45') + ring(12, function () { return P('M47 19h6v4h-6Z', '#5a6068') }), '#fff'],
    'pirate-high': ['knob', '', ring(8, function (i) { return P('M47 0h6l1 20h-8Z', i ? '#a5672f' : '#ffd23e') }) + C(50, 50, 36, 'none', 'stroke="#7a441a" stroke-width="11"') + C(50, 50, 36, 'none', 'stroke="#c58a4c" stroke-width="3"') + C(50, 50, 27, '#f6e6bd', 'stroke="#c79a3a" stroke-width="3"'), '#2c2110'],
    'school-high': ['knob', C(50, 50, 46, 'none', 'stroke="#8d96d8" stroke-width="2" stroke-dasharray="1 27.9"') + C(50, 50, 40, 'none', 'stroke="#3a3f92" stroke-width="2"') + C(50, 50, 31, '#fff0b8') + C(36, 36, 5, '#ecd68a') + C(66, 66, 6, '#ecd68a') + C(68, 38, 3.5, '#ecd68a'), P('M50 0l3.6 7 7.6 1-5.600 5.300 1.400 7.700L50 17.300 43 21l1.400-7.700L38.800 8l7.600-1Z', '#e0a020'), '#1a1a4a'],
    submarine: ['knob', C(50, 50, 48, '#b98a3d') + C(50, 50, 41, '#f3fbf9') + P('M21 79A41 41 0 1 1 79 79L72 72A31 31 0 1 0 28 72Z', '#8fd6c6') + ring(10, function () { return P('M49.200 10h1.600v8h-1.600Z', '#0f4a4a') }), P('M46.500 50 50 11l3.500 39Z', '#d8402c') + C(50, 50, 22, '#0f4a4a', 'stroke="#b98a3d" stroke-width="3"'), '#ffe2a0'],
    history: ['slide'], 'school-low': ['slide'], 'dino-mid': ['slide'], space: ['pad'], 'park-high': ['pad'], 'dino-high': ['pad'], toy: ['pad'], 'park-mid': ['pad'], lab: ['tube'], 'school-mid': ['tube']
  };
  var id = '{LK3ID}', S = K[id], m = S[0], cur = 0, HP = { tap: '그림을 누르면 숫자가 하나씩 커져요', wheel: '위아래 숫자를 눌러 돌려요', side: '◀ ▶를 눌러 숫자를 맞춰요', knob: '누르면 한 칸씩 돌아가요', slide: '좌우로 밀어 숫자를 맞춰요', pad: '숫자 단추를 차례로 눌러요', tube: '누르면 한 칸씩 차올라요' };
  function B(i, v, c, t, l) { return '<button type="button" class="' + c + '" data-d="' + i + '" data-v="' + v + '" aria-label="' + (i + 1) + '번째 숫자 ' + (l || (v > 0 ? '올리기' : '내리기')) + '">' + t + '</button>' }
  function svg(x) { return '<svg viewBox="0 0 100 100" aria-hidden="true">' + x + '</svg>' }
  function n10(v) { return (v + 10) % 10 }
  function cells(e) {
    return m === 'pad' ? '<div class="lk-w">' + e.map(function (d, i) { return '<button type="button" class="lk-c' + (i === cur ? ' on' : '') + '" data-cur="' + i + '" aria-label="' + (i + 1) + '번째 숫자 고르기, 지금 ' + d + '"><b>' + d + '</b></button>' }).join('') + '</div><div class="lk-p">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (k) { return B(cur, k - e[cur], 'lk-k', k, k + '로 맞추기') }).join('') + '</div>'
      : e.map(function (d, i) {
        var b = '<b>' + d + '</b>', h = m === 'tap' ? B(i, 1, 'lk-t', svg(S[1]) + b)
          : m === 'wheel' ? B(i, -1, 'lk-u', n10(d - 1)) + b + B(i, 1, 'lk-u', n10(d + 1))
          : m === 'side' ? B(i, -1, 'lk-a', '◀') + b + B(i, 1, 'lk-a', '▶')
          : m === 'knob' ? B(i, 1, 'lk-t', svg(S[1] + '<g class="lk-r" transform="rotate(' + d * 36 + ' 50 50)">' + S[2] + '</g>') + b)
          : m === 'slide' ? b + '<span class="lk-sl"><span aria-hidden="true"><i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></span><input type="range" min="0" max="9" step="1" value="' + d + '" aria-label="' + (i + 1) + '번째 숫자"></span><button type="button" hidden data-d="' + i + '"></button>'
          : '<button type="button" class="lk-g" data-d="' + i + '" data-v="1" aria-label="' + (i + 1) + '번째 숫자 올리기">' + [9, 8, 7, 6, 5, 4, 3, 2, 1].map(function (k) { return '<i' + (k <= d ? ' class="on"' : '') + '></i>' }).join('') + b + '</button>';
        return '<div class="lk-c">' + h + '</div>'
      }).join('')
  }
  /* 밀기: 막대가 움직이면 숨은 단추를 눌러 준 것처럼 알림(정답 판정은 한 길로) */
  document.addEventListener('input', function (e) { var r = e.target; if (!r.closest || !r.closest('.lk-sl')) return; var c = r.closest('.lk-c'), b = c.querySelector('button'), v = r.value - c.querySelector('b').textContent; if (v) { b.dataset.v = v; b.click() } });
  return {
    m: m, help: HP[m], num: function (e) { cur = 0; return '<div class="es-dials lk lk-' + m + ' lk-x' + e.length + '">' + cells(e) + '</div>' },
    pick: function (b) { cur = +b.dataset.cur; this.draw(b, null) },
    draw: function (b, e) {
      if (m === 'slide') { b.parentNode.querySelector('b').textContent = e[+b.dataset.d]; return }
      var D = b.closest('.es-dials'), all = [].slice.call(D.querySelectorAll('button')), k = all.indexOf(b), v = e || [].map.call(D.querySelectorAll('.lk-w b'), function (x) { return +x.textContent });
      if (e && m === 'pad') cur = (cur + 1) % e.length; D.innerHTML = cells(v); var f = D.querySelectorAll('button')[k]; if (f) f.focus({ preventScroll: true })
    },
    slot: m === 'tap' ? svg(S[1]) : m === 'knob' ? svg(S[1] || S[2]) : ''
  }
})();
