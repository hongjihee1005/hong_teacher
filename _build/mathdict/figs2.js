/* 예전에 그림이 없던 낱말의 그림(2026-12-27 팝업북). FIGW[낱말]() → 200×140 svg. 틀·class는 figs.js와 같음 */
var FIGW = (function () {
  function S(b, l) { return '<svg class="fd-svg" viewBox="0 0 200 140" role="img" aria-label="' + l + '">' + b + '</svg>' }
  function T(x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || 'fd-t') + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>' }
  function L(a, b, c) { return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="' + (c || 'fd-l') + '"/>' }
  function R(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="' + (c || 'fd-f') + '"/>' }
  function C(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + (c || 'fd-f') + '"/>' }
  function bar(x, y, w, h, n, on, c) { var s = ''; for (var i = 0; i < n; i++) s += R(x + w * i / n, y, w / n, h, i < on ? c || 'fd-f' : 'fd-o'); return s }
  function fr(x, y, a, b, ca, cb) { return T(x, y - 8, a, 'fd-big ' + (ca || '')) + L([x - 16, y], [x + 16, y], 'fd-l') + T(x, y + 27, b, 'fd-big ' + (cb || '')) }
  function nums(L0, y, hit, x0, st) { return L0.map(function (v, i) { var x = x0 + i * st, h = hit.indexOf(v) >= 0; return (h ? C(x, y - 5, 12, 'fd-f3') : '') + T(x, y, v, h ? 'fd-t fd-acc' : 'fd-t') }).join('') }
  function share(n, k, rem) { var s = ''; for (var i = 0; i < n; i++) { s += R(12 + i * 176 / n, 22, 176 / n - 8, 50, 'fd-o'); for (var j = 0; j < k; j++) s += C(12 + i * 176 / n + (176 / n - 8) * (j % 2 + .5) / 2, 36 + Math.floor(j / 2) * 22, 7, 'fd-f') } return s }
  function rnd(a, b, m, up, l) { var X = function (v) { return 20 + (v - 120) * 16 }, s = L([12, 74], [188, 74]); for (var v = 120; v <= 130; v++) s += L([X(v), v % 5 ? 69 : 64], [X(v), v % 5 ? 79 : 84]); return S(s + T(20, 104, 120) + T(180, 104, 130) + C(X(m), 74, 6, 'fd-dot') + T(X(m), 55, m, 'fd-t fd-acc') + '<path d="M' + X(m) + ' 38 Q' + (X(m) + X(up)) / 2 + ' 8 ' + X(up) + ' 52" class="fd-arc"/>' + T(100, 130, m + ' → ' + up, 'fd-t2'), l) }
  function V(a, b, c, x, w, h, t) { return '<ellipse cx="' + x + '" cy="62" rx="' + w + '" ry="' + h + '" class="' + c + '" fill-opacity=".55"/>' + T(a, 18, t[0], 'fd-s') + (b ? T(b, 18, t[1], 'fd-s') : '') }
  function venn(l, r, m, A, B, big, cap) { return S(V(56, 144, 'fd-f', 78, 58, 38, [l, r]) + V(-90, 0, 'fd-f2', 122, 58, 38, ['']) + A.map(function (t, i) { return T(42, 56 + i * 20, t) }).join('') + B.map(function (t, i) { return T(158, 56 + i * 20, t) }).join('') + m.map(function (t, i) { var x = m.length > 2 ? 88 + (i % 2) * 24 : 100, y = m.length > 2 ? 57 + Math.floor(i / 2) * 20 : 57 + i * 20; return (t === big ? C(x, y - 5, 11, 'fd-f3') : '') + T(x, y, t, t === big ? 'fd-t fd-acc' : 'fd-t') }).join('') + T(100, 128, cap, 'fd-t2'), cap) }
  function cup(x, n, c) { var s = ''; for (var i = 0; i < n; i++) s += '<path d="M' + (x + i * 20) + ' 0 h15 l-2 18 h-11 z" class="' + c + '"/>'; return s }
  function row(y, b) { return '<g transform="translate(0 ' + y + ')">' + b + '</g>' }
  return {
    '평균': function () { return FIG.avg().replace(/(<text x=")[\d.]+("[^>]*text-anchor=")\w+(">평균)/, '$1' + 199 + '$2end$3') },
    '몫': function () { return S(share(3, 4) + T(100, 104, '12 ÷ 3 = <tspan class="fd-acc">4</tspan>', 'fd-big') + T(100, 128, '한 묶음에 4개씩', 'fd-s'), '12 나누기 3의 몫은 4') },
    '나누어떨어진다': function () { return S(share(5, 3) + T(100, 104, '15 ÷ 5 = 3', 'fd-big') + T(100, 128, '남은 것 0', 'fd-t fd-acc'), '15 나누기 5는 나머지가 0') },
    '분모': function () { return S(bar(14, 48, 110, 40, 4, 3) + fr(160, 68, 3, 4, '', 'fd-acc') + T(69, 112, '똑같이 4로 나눔', 'fd-s'), '4분의 3에서 분모는 4') },
    '분자': function () { return S(bar(14, 48, 110, 40, 4, 3) + fr(160, 68, 3, 4, 'fd-acc') + T(69, 112, '그 가운데 3칸', 'fd-s'), '4분의 3에서 분자는 3') },
    '진분수': function () { return S(bar(14, 48, 110, 40, 5, 2) + fr(160, 68, 2, 5) + T(69, 112, '1보다 작아요', 'fd-s'), '5분의 2') },
    '가분수': function () { return S(bar(12, 28, 104, 32, 4, 4) + bar(12, 72, 104, 32, 4, 1) + fr(156, 68, 5, 4) + T(64, 126, '4칸짜리 1개와 1칸', 'fd-s'), '4분의 5') },
    '소수점': function () { return S(T(100, 82, '2 . 75', 'fd-huge') + C(85, 79, 13, 'fd-hlr') + T(56, 118, '자연수 부분', 'fd-s') + T(136, 118, '소수 부분', 'fd-s'), '2.75의 소수점') },
    '만': function () { var s = ''; for (var i = 0; i < 10; i++) s += R(14 + (i % 5) * 35, 18 + Math.floor(i / 5) * 32, 31, 25) + T(29.5 + (i % 5) * 35, 35 + Math.floor(i / 5) * 32, '1000', 'fd-xs'); return S(s + T(100, 112, '10000', 'fd-big') + T(100, 131, '1000이 10개', 'fd-s'), '1000이 10개면 10000') },
    '억': function () { return S(T(100, 34, '1000만이 10개', 'fd-s') + T(100, 78, '1 0000 0000', 'fd-big') + T(36, 104, '억', 'fd-t fd-acc') + T(84, 104, '만', 'fd-t') + T(150, 104, '일', 'fd-t') + T(100, 128, '0이 8개', 'fd-s'), '1억은 0이 8개') },
    '조': function () { return S(T(100, 34, '1000억이 10개', 'fd-s') + T(100, 76, '1 0000 0000 0000', 'fd-mid') + T(18, 102, '조', 'fd-t fd-acc') + T(62, 102, '억', 'fd-t') + T(114, 102, '만', 'fd-t') + T(166, 102, '일', 'fd-t') + T(100, 128, '0이 12개', 'fd-s'), '1조는 0이 12개') },
    '공약수': function () { return venn('12의 약수', '18의 약수', [1, 2, 3, 6], [4, 12], [9, 18], 0, '1, 2, 3, 6') },
    '최대공약수': function () { return venn('12의 약수', '18의 약수', [1, 2, 3, 6], [4, 12], [9, 18], 6, '가장 큰 것은 6') },
    '공배수': function () { return S(T(4, 40, '4의 배수', 'fd-xs', 'start') + nums([4, 8, 12, 16, 20, 24], 62, [12, 24], 18, 32) + T(4, 88, '6의 배수', 'fd-xs', 'start') + nums([6, 12, 18, 24], 110, [12, 24], 26, 46) + T(100, 134, '12, 24, 36, …', 'fd-t2'), '4와 6의 공배수 12, 24') },
    '최소공배수': function () { return S(T(4, 40, '4의 배수', 'fd-xs', 'start') + nums([4, 8, 12, 16, 20, 24], 62, [12], 18, 32) + T(4, 88, '6의 배수', 'fd-xs', 'start') + nums([6, 12, 18, 24], 110, [12], 26, 46) + T(100, 134, '가장 작은 것은 12', 'fd-t2'), '4와 6의 최소공배수 12') },
    '기약분수': function () { return S(bar(14, 48, 110, 40, 4, 3) + fr(160, 68, 3, 4) + T(90, 118, '3과 4의 공약수는 1뿐', 'fd-s'), '4분의 3은 기약분수') },
    '통분': function () { return S(bar(8, 22, 78, 28, 2, 1) + bar(114, 22, 78, 28, 6, 3) + T(100, 42, '→', 'fd-t2') + T(47, 66, '1/2', 'fd-t') + T(153, 66, '3/6', 'fd-t fd-acc') + bar(8, 82, 78, 28, 3, 1, 'fd-f2') + bar(114, 82, 78, 28, 6, 2, 'fd-f2') + T(100, 102, '→', 'fd-t2') + T(47, 127, '1/3', 'fd-t') + T(153, 127, '2/6', 'fd-t fd-acc'), '2분의 1과 3분의 1을 6분의 3과 6분의 2로') },
    '공통분모': function () { return S(bar(14, 22, 110, 32, 6, 3) + bar(14, 78, 110, 32, 6, 2, 'fd-f2') + fr(160, 38, 3, 6, '', 'fd-acc') + fr(160, 98, 2, 6, '', 'fd-acc'), '6분의 3과 6분의 2의 공통분모 6') },
    '올림': function () { return rnd(0, 0, 123, 130, '123을 올림하면 130') }, '버림': function () { return rnd(0, 0, 128, 120, '128을 버림하면 120') },
    '반올림': function () { var X = function (v) { return 20 + (v - 120) * 16 }, s = L([12, 70], [188, 70]); for (var v = 120; v <= 130; v++) s += L([X(v), v % 5 ? 65 : 60], [X(v), v % 5 ? 75 : 80]); return S(s + T(20, 98, 120) + T(180, 98, 130) + '<path d="M84 52 Q50 22 22 50" class="fd-arc"/><path d="M100 52 Q142 14 178 50" class="fd-arc"/>' + C(84, 70, 5, 'fd-dot') + C(100, 70, 5, 'fd-dot') + T(76, 118, '124 → 120', 'fd-s') + T(146, 118, '125 → 130', 'fd-s'), '124는 120, 125는 130') },
    '비율': function () { return S(R(20, 24, 160, 26, 'fd-o') + R(20, 24, 120, 26) + T(80, 42, 3) + L([20, 62], [180, 62], 'fd-l') + T(100, 82, 4) + T(100, 120, '3 ÷ 4 = 0.75', 'fd-t2'), '3 대 4의 비율은 0.75') },
    '비례식': function () { return S(row(16, cup(14, 2, 'fd-f3') + cup(70, 3, 'fd-f2')) + row(48, cup(14, 4, 'fd-f3') + '<g transform="translate(0 0)">' + cup(104, 3, 'fd-f2') + '</g>') + row(68, cup(104, 3, 'fd-f2')) + T(198, 30, '2 : 3', 'fd-s', 'end') + T(198, 72, '4 : 6', 'fd-s', 'end') + T(100, 124, '2 : 3 = 4 : 6', 'fd-big'), '2 대 3은 4 대 6과 같다') },
    '비례배분': function () { var s = ''; for (var i = 0; i < 10; i++) s += C(20 + i * 17.7, 34, 7.5, i < 4 ? 'fd-f3' : 'fd-f2'); return S(s + '<path d="M12 52 v8 h70 v-8M84 52 v8 h104 v-8" class="fd-arc"/>' + T(47, 82, '4개', 'fd-t') + T(136, 82, '6개', 'fd-t') + T(100, 122, '2 : 3으로 나누기', 'fd-t2'), '10개를 4개와 6개로') },
    '그램·킬로그램': function () { return S('<path d="M30 62 h50 l8 48 h-66 z" class="fd-f2"/>' + C(55, 48, 12, 'fd-o') + T(55, 98, '1 kg', 'fd-t2') + T(104, 92, '=', 'fd-big') + '<path d="M128 62 h50 l8 48 h-66 z" class="fd-f"/>' + C(153, 48, 12, 'fd-o') + T(153, 98, '1000 g', 'fd-t2') + T(100, 132, '1 kg = 1000 g', 'fd-s'), '1킬로그램은 1000그램') },
    '리터·밀리리터': function () { var s = '<path d="M20 26 h44 v84 h-44 z" class="fd-o"/><path d="M20 38 h44 v72 h-44 z" class="fd-f2"/>' + T(42, 82, '1 L', 'fd-t2') + T(82, 82, '=', 'fd-big'); for (var i = 0; i < 5; i++) s += R(100 + i * 19, 72, 15, 38, 'fd-f2') + T(107.5 + i * 19, 126, '200', 'fd-xs'); return S(s + T(147, 58, '200 mL가 5개', 'fd-s'), '1리터는 200밀리리터 5개') }
  };
})();
