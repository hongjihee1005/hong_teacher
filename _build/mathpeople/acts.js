/* 해 보기 열세 가지(2026-12-27): W.<이름>(칸, K). K = {h 큰 물음, say 안내, btn 단추, num 숫자 칸과 숫자판, done 다 했어요, tall 세로 화면, still 움직임 줄이기}. 판정 수는 check.js가 다시 셈 */
var W = {}, NS = 'http://www.w3.org/2000/svg';
function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, '') }
function J(n, a, b) { return n + (/[013678]$/.test(n) ? a : b) }
function each(h, q, f) { [].forEach.call(h.querySelectorAll(q), f) }
function key(e) { if (e.key === 'Enter' || e.key === ' ') { var t = e.target.closest('[role=button]'); if (t && t.tagName !== 'BUTTON') { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })) } } }
var ROCK = '<path d="M8 40Q4 26 16 14Q28 4 38 14Q48 26 43 40Q26 47 8 40Z" fill="#8E9499"/><path d="M14 26Q18 12 30 12Q22 18 20 30Z" fill="#fff" opacity=".3"/><path d="M8 40Q26 47 43 40Q46 32 43 24Q38 38 8 40Z" fill="#1f2529" opacity=".25"/>',
  STAR = '<path d="M25 5l6 13 14 2-10 10 2.500 14L25 37l-12.500 7L15 30 5 20l14-2z" fill="#F5C44B" stroke="#B9841F" stroke-width="2" stroke-linejoin="round"/>',
  BOT = '<rect x="9" y="14" width="32" height="25" rx="7" fill="#DDE6EA"/><rect x="9" y="28" width="32" height="11" rx="6" fill="#9FB2BD"/><rect x="14" y="19" width="22" height="11" rx="5" fill="#26323A"/><circle cx="20" cy="24.500" r="2.500" fill="#8FE0D0"/><circle cx="30" cy="24.500" r="2.500" fill="#8FE0D0"/><path d="M25 14V7" stroke="#7d8f99" stroke-width="3"/><circle cx="25" cy="6" r="3" fill="#D9604E"/><path d="M14 40v4M36 40v4" stroke="#56656e" stroke-width="7" stroke-linecap="round"/>';

/* 탈레스: 해를 끌어 그림자 맞추기 */
W.shadow = function (host, K) {
  var tall = K.tall, VW = tall ? 560 : 1366, VH = tall ? 600 : 690, gy = tall ? 500 : 600, rd = 0, a = tall ? 60 : 62, lock = false, drag = false, svg;
  var RS = [{ n: '피라미드', H: 146, half: 115, st: 1, x: tall ? 292 : 800, k: tall ? 1.08 : 2.05, sk: tall ? 56 : 96 },
  { n: '나무', H: 5, half: 0, st: 1, sh: 2, x: tall ? 350 : 860, k: tall ? 32 : 62 }, { n: '건물', H: 10, half: 0, st: 2, sh: 3, x: tall ? 350 : 860, k: tall ? 21 : 38 }];
  function ang() { return a * Math.PI / 180 }
  function dim(x1, x2, y, t, c) { return '<path d="M' + x1 + ' ' + (y - 8) + 'V' + (y + 8) + 'M' + x2 + ' ' + (y - 8) + 'V' + (y + 8) + 'M' + x1 + ' ' + y + 'H' + x2 + '" stroke="' + (c || '#4A3320') + '" stroke-width="2.500" fill="none"/><text x="' + (x1 + x2) / 2 + '" y="' + (y + (tall ? 27 : 32)) + '" text-anchor="middle" font-size="' + (tall ? 21 : 25) + '" fill="#4A3320">' + t + '</text>' }
  function draw() {
    var r = RS[rd], u = r.k, H = r.H * u, tx = r.x, ty = gy - H, S = H / Math.tan(ang()), sx = tx - S, su = r.sk || u, bx = tall ? 520 : 1250, sh = r.st * su, ss = sh / Math.tan(ang());
    var D = tall ? 190 : 330, cx = tx + D * Math.cos(ang()), cy = ty - D * Math.sin(ang()), s = '';
    if (rd) { D = tall ? 170 : 260; cx = tx + D * Math.cos(ang()); cy = ty - D * Math.sin(ang()) }
    var top = tall ? 60 : 132; if (cy < top) { D = (ty - top) / Math.sin(ang()); cx = tx + D * Math.cos(ang()); cy = top }
    s += '<path d="M-1400 ' + gy + 'H2800V' + (VH + 900) + 'H-1400Z" fill="#DDB573"/><path d="M-1400 ' + gy + 'H2800V' + (gy + 12) + 'H-1400Z" fill="#C99A55"/>';
    s += '<path d="M' + tx + ' ' + ty + 'L' + cx + ' ' + cy + '" stroke="#fff" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/><path d="M' + tx + ' ' + ty + 'L' + sx + ' ' + gy + '" stroke="#F1A93B" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>';
    s += '<path d="M' + tx + ' ' + ty + 'L' + sx + ' ' + gy + 'H' + (tx + r.half * u) + 'Z" fill="#6b4a1f" opacity=".2"/>';
    if (!rd) { var h = r.half * u, k, q, L = ''; for (k = 1; k < 16; k++) { q = k / 16; L += 'M' + (tx - h * q) + ' ' + (ty + H * q) + 'H' + (tx + h * q) } s += '<path d="M' + (tx - h) + ' ' + gy + 'L' + tx + ' ' + ty + 'L' + (tx + h) + ' ' + gy + 'Z" fill="#E9C583"/><path d="M' + tx + ' ' + ty + 'L' + (tx + h) + ' ' + gy + 'H' + (tx + h * .3) + 'Z" fill="#B98A4B" opacity=".55"/><path d="' + L + '" stroke="#8a6232" stroke-opacity=".3" stroke-width="1.500"/>' }
    else if (rd === 1) { var z = H / 100; s += '<path d="M' + (tx - 7 * z) + ' ' + gy + 'Q' + (tx - 2 * z) + ' ' + (gy - 40 * z) + ' ' + (tx - 4 * z) + ' ' + (gy - 60 * z) + 'H' + (tx + 5 * z) + 'Q' + (tx + 3 * z) + ' ' + (gy - 40 * z) + ' ' + (tx + 9 * z) + ' ' + gy + 'Z" fill="#7a5638"/>' + [[0, 74, 26], [-17, 58, 19], [18, 58, 20], [2, 52, 18]].map(function (c) { return '<circle cx="' + (tx + c[0] * z) + '" cy="' + (gy - c[1] * z) + '" r="' + c[2] * z + '" fill="#5E8E57"/>' }).join('') + '<circle cx="' + (tx - 8 * z) + '" cy="' + (gy - 80 * z) + '" r="' + 14 * z + '" fill="#fff" opacity=".14"/>' }
    else { var w = tall ? 74 : 124; s += '<rect x="' + tx + '" y="' + ty + '" width="' + w + '" height="' + H + '" fill="#C9775A"/><rect x="' + tx + '" y="' + ty + '" width="' + w + '" height="' + H + '" fill="url(#yside)"/><rect x="' + tx + '" y="' + ty + '" width="' + (w + 6) + '" height="10" fill="#F0E6D2"/>'; for (k = 0; k < 4; k++) for (q = 0; q < 2; q++) s += '<rect x="' + (tx + w * (.16 + q * .42)) + '" y="' + (ty + H * (.12 + k * .21)) + '" width="' + w * .26 + '" height="' + H * .13 + '" fill="#CFE3EA" stroke="#F0E6D2" stroke-width="3"/>' }
    s += '<path d="M' + bx + ' ' + (gy - sh) + 'L' + (bx - ss) + ' ' + gy + 'H' + bx + 'Z" fill="#6b4a1f" opacity=".26"/><path d="M' + (bx + 3) + ' ' + (gy - sh) + 'L' + (bx - ss) + ' ' + gy + '" stroke="#F1A93B" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/><rect x="' + bx + '" y="' + (gy - sh) + '" width="9" height="' + sh + '" rx="2" fill="#6b4a2a"/><text x="' + (bx + (tall ? 30 : 16)) + '" y="' + (gy - sh - 12) + '" text-anchor="' + (tall ? 'end' : 'middle') + '" font-size="' + (tall ? 20 : 25) + '" fill="#4A3320">막대 ' + r.st + ' m</text>';
    var sl = rd ? r.sh : r.st / Math.tan(ang()); s += dim(bx - ss, bx, gy + 24, (tall ? '' : '그림자 ') + f1(sl) + ' m');
    if (rd) s += dim(sx, tx, gy + 24, r.n + ' 그림자 ' + r.H * r.sh / r.st + ' m');
    else { if (S > r.half * u + 30) s += dim(sx, tx - r.half * u, gy + 24, lock ? '31 m' : '') ; s += dim(tx - r.half * u, tx, gy + (lock || !tall ? 24 : 24), tall ? '절반 115 m' : '바닥의 절반 115 m') }
    s += '<path d="M' + tx + ' ' + ty + 'V' + gy + '" stroke="#fff" stroke-width="3" stroke-dasharray="7 8" opacity="' + (rd === 2 ? 0 : .9) + '"/>';
    s += '<g class="sn' + (lock ? ' lk' : '') + '" role="slider" tabindex="0" aria-label="해의 높이" aria-valuemin="32" aria-valuemax="76" aria-valuenow="' + Math.round(a) + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (tall ? 70 : 110) + '" fill="url(#ylamp)"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (tall ? 27 : 40) + '" fill="#FFF1C2" stroke="#F4C95A" stroke-width="4"/>' + (lock ? '' : '<path d="M' + (cx - (tall ? 40 : 58)) + ' ' + (cy - 12) + 'l-13 12l13 12M' + (cx + (tall ? 40 : 58)) + ' ' + (cy - 12) + 'l13 12l-13 12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>') + '</g>';
    svg.innerHTML = s;
  }
  host.innerHTML = '<svg class="fig sdw" viewBox="0 0 ' + VW + ' ' + VH + '" preserveAspectRatio="xMidYMax meet" style="overflow:visible"></svg>'; svg = host.firstChild;
  function set(v) {
    if (lock) return; a = Math.max(tall ? 34 : 32, Math.min(76, v)); var ok = Math.abs(a - 45) < 1.3; if (ok && !drag) hit(); else draw();
    if (!lock) K.say(ok ? '딱 맞았어요! 손을 떼 보세요.' : a > 45 ? '그림자가 막대보다 짧아요. 해를 더 낮춰 보세요.' : '그림자가 막대보다 길어요. 해를 더 높여 보세요.')
  }
  function hit() { a = 45; lock = true; draw(); K.say('막대와 그림자의 길이가 같아요! 이때는 피라미드의 높이도 <b>한가운데부터 잰 그림자</b>의 길이와 같아요. 몇 m일까요?', 'ok'); K.num([146], '높이 {} m', next, '바닥의 절반 115 m와 바깥 그림자 31 m를 더해요.') }
  function next() {
    if (rd === 2) { K.say('맞아요. 그림자 3 m마다 높이가 2 m이니 15 m는 그 5배, 높이는 10 m예요. 그림자만 있으면 무엇이든 잴 수 있어요!', 'ok'); return K.done() }
    var t = rd ? '맞아요. 나무의 높이는 그림자 10 m의 절반이에요.' : '맞아요, 약 146 m! 탈레스처럼 해냈어요.'; K.say(t, 'ok');
    K.btn([{ t: rd ? '건물도 재기' : '나무도 재기', go: 1, f: function () { rd++; var r = RS[rd]; a = Math.atan(r.st / r.sh) * 180 / Math.PI; K.h('그림자가 막대와 다르면?'); draw(); K.say('이번에는 막대 ' + r.st + ' m의 그림자가 ' + r.sh + ' m예요. ' + r.n + '의 그림자가 ' + r.H * r.sh / r.st + ' m라면 높이는 몇 m일까요?'); K.num([r.H], '높이 {} m', next, rd === 1 ? '막대의 그림자는 막대의 2배예요. 나무도 그래요.' : '15 m는 3 m의 몇 배일까요? 2 m도 그만큼 곱해요.') } }])
  }
  function pt(e) { var m = svg.getScreenCTM().inverse(), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(m); var r = RS[rd]; return Math.atan2((gy - r.H * r.k) - p.y, p.x - r.x) * 180 / Math.PI }
  svg.addEventListener('pointerdown', function (e) { if (lock || !e.target.closest('.sn')) return; drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault() });
  svg.addEventListener('pointermove', function (e) { if (drag) { var v = pt(e); if (v < -90) v = 76; set(v) } });
  function up() { if (!drag) return; drag = false; if (Math.abs(a - 45) < 1.3) hit() } svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  svg.addEventListener('keydown', function (e) { var d = { ArrowUp: 1, ArrowLeft: 1, ArrowDown: -1, ArrowRight: -1 }[e.key]; if (d && !lock && e.target.closest('.sn')) { e.preventDefault(); set(a + d); var s = svg.querySelector('.sn'); if (s) s.focus() } });
  K.h('사다리도 긴 자도 없이<br>피라미드의 높이를 재려면?'); draw(); K.say('해를 끌어서 막대와 그림자의 길이가 같아지게 해 보세요.');
};

/* 아르키메데스: 모래 위의 원 */
W.polygon = function (host, K) {
  var n = 6, svg, g = 0;
  function poly(r, t, a0) { var s = ''; for (var i = 0; i < n; i++) { var a = a0 + i * 2 * Math.PI / n; s += (i ? 'L' : 'M') + (300 + r * Math.cos(a)).toFixed(2) + ' ' + (290 + r * Math.sin(a)).toFixed(2) } return s + 'Z' }
  function draw() {
    var lo = n * Math.sin(Math.PI / n), hi = n * Math.tan(Math.PI / n), x = function (v) { return 60 + (v - 2.95) / .57 * 480 }, h = Math.PI / n, s;
    s = '<circle cx="300" cy="290" r="205" fill="#F3E3B8" stroke="#7c5f33" stroke-width="6"/><path d="M95 290H505" stroke="#7c5f33" stroke-width="3" stroke-dasharray="4 9" stroke-linecap="round"/><text x="300" y="280" text-anchor="middle" font-size="25" fill="#6b5028">지름</text>';
    s += '<path d="' + poly(205 / Math.cos(h), 0, h) + '" fill="none" stroke="#2F6F98" stroke-width="4"/><path d="' + poly(205, 0, 0) + '" fill="none" stroke="#B8432F" stroke-width="4"/>';
    if (n >= 24) s += '<circle cx="300" cy="85" r="26" fill="none" stroke="#33271a" stroke-width="4"/><path d="M322 72L388 40" stroke="#33271a" stroke-width="4"/><g transform="translate(470 74)"><circle r="82" fill="#F3E3B8" stroke="#33271a" stroke-width="5"/><g clip-path="url(#ylens)">' + (function () { var m = 12, R = 205 * m, r1 = R * Math.cos(h), w = R * Math.sin(h), p = function (rr, k) { var a = -Math.PI / 2 + k * h; return (rr * Math.cos(a)).toFixed(1) + ' ' + (rr * Math.sin(a) + R).toFixed(1) }; return '<circle cy="' + R + '" r="' + R + '" fill="none" stroke="#7c5f33" stroke-width="5"/><path d="M' + p(R, -3) + 'L' + p(R, -1) + 'L' + p(R, 1) + 'L' + p(R, 3) + '" fill="none" stroke="#B8432F" stroke-width="5"/><path d="M' + p(R / Math.cos(h), -4) + 'L' + p(R / Math.cos(h), -2) + 'L' + p(R / Math.cos(h), 0) + 'L' + p(R / Math.cos(h), 2) + 'L' + p(R / Math.cos(h), 4) + '" fill="none" stroke="#2F6F98" stroke-width="5"/>' })() + '</g></g><text x="470" y="184" text-anchor="middle" font-size="21" fill="#4A3A20">12배로 크게</text>';
    s += '<path d="M60 600H540" stroke="#6b5028" stroke-width="5" stroke-linecap="round"/>' + [3, 3.1, 3.2, 3.3, 3.4, 3.5].map(function (v) { return '<path d="M' + x(v) + ' 590V610" stroke="#6b5028" stroke-width="3"/><text x="' + x(v) + '" y="640" text-anchor="middle" font-size="22" fill="#6b5028">' + v + '</text>' }).join('');
    s += '<rect x="' + x(lo) + '" y="586" width="' + Math.max(3, x(hi) - x(lo)) + '" height="28" fill="#E8A83A" opacity=".85"/><text x="' + Math.min(x(lo) + 4, 250) + '" y="570" text-anchor="' + (n > 6 ? 'end' : 'start') + '" font-size="27" fill="#B8432F">' + lo.toFixed(n > 24 ? 4 : 2) + '</text><text x="' + (n > 6 ? Math.max(x(hi), x(lo) + 24) : x(hi)) + '" y="570" text-anchor="' + (n > 6 ? 'start' : 'end') + '" font-size="27" fill="#2F6F98">' + hi.toFixed(n > 24 ? 4 : 2) + '</text>';
    svg.innerHTML = '<clipPath id="ylens"><circle r="80"/></clipPath>' + s;
  }
  host.innerHTML = '<svg class="fig" viewBox="40 -20 530 675"></svg>'; svg = host.firstChild; draw();
  K.h('원의 둘레는<br>지름의 몇 배일까?');
  function dbl() { return { t: '변의 수를 두 배로', go: 1, f: function () {
    n *= 2; draw(); var lo = n * Math.sin(Math.PI / n), hi = n * Math.tan(Math.PI / n);
    if (n >= 96) { K.say('정96각형! 아르키메데스가 손으로 계산한 데까지 왔어요. 원의 둘레는 지름의 <b>' + lo.toFixed(4) + '배</b>와 <b>' + hi.toFixed(4) + '배</b> 사이, 약 3.14배예요.', 'ok'); K.btn([]); K.done() }
    else { K.say('정' + n + '각형이에요. 원의 둘레는 지름의 <b>' + lo.toFixed(2) + '배</b>보다 길고 <b>' + hi.toFixed(2) + '배</b>보다 짧아요. 두 수가 점점 가까워져요.'); K.btn([dbl()]) }
  } } }
  K.say('원 안에 빨간 정육각형을 그렸어요. 둘레가 꼭 지름의 3배예요. 그럼 <b>원의 둘레</b>는 3배보다 길까요, 짧을까요?');
  K.btn([{ t: '3배보다 길어요', f: function () { K.say('맞아요. 원은 빨간 육각형 바깥을 돌고, 파란 육각형 안쪽에 있어요. 그래서 3배와 3.46배 사이예요. 변의 수를 늘려 더 바짝 좁혀 볼까요?', 'ok'); K.btn([dbl()]) } }, { t: '3배보다 짧아요', f: function () { K.say('육각형의 변은 원 안을 가로질러 가는 지름길이에요. 둥글게 돌아가는 원과 견주면?', 'bad') } }]);
};

/* 에라토스테네스: 돌벽의 체 */
W.sieve = function (host, K) {
  var out = { 1: 1 }, pr = {}, col = { 2: 'a', 3: 'b', 5: 'c', 7: 'd' }, miss = 0, h = '';
  for (var i = 1; i <= 100; i++) h += '<button type="button" data-n="' + i + '">' + i + '</button>';
  host.innerHTML = '<div class="sv" role="group" aria-label="1부터 100까지">' + h + '</div>'; var B = host.firstChild.children; B[0].className = 'x one';
  function next() { for (var n = 2; n <= 100; n++) if (!out[n] && !pr[n]) return n; return 0 }
  K.h('소수만 남기는<br>체를 만들려면?'); K.say('1은 소수가 아니라서 먼저 지웠어요. <b>남아 있는 가장 작은 수</b>를 누르면 그 수는 남고, 그 수의 배수가 지워져요.');
  host.firstChild.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; var n = +b.dataset.n, want = next(); if (!want || out[n] || pr[n]) return;
    if (n !== want) { miss++; K.say(miss > 1 ? '지금 남아 있는 가장 작은 수는 <b>' + want + '</b>예요.' : n + '보다 작은 수가 아직 남아 있어요.', 'bad'); return }
    miss = 0; pr[n] = 1;
    if (n * n > 100) { for (var m = 2; m <= 100; m++) if (!out[m]) { pr[m] = 1; B[m - 1].className = 'p' } K.say(n + ' × ' + n + '은 100보다 커요. 그래서 더 지울 배수가 없어요. 남은 수는 모두 소수, <b>25개</b>예요!', 'ok'); return K.done() }
    b.className = 'p'; var c = 0; for (var k = 2 * n; k <= 100; k += n) if (!out[k]) { out[k] = 1; c++; B[k - 1].className = 'x ' + col[n]; B[k - 1].style.animationDelay = (K.still ? 0 : c * 18) + 'ms' }
    K.say('<b>' + n + '</b>' + (n === 2 || n === 5 ? '는' : '은') + ' 소수! ' + n + '의 배수 ' + c + '개를 지웠어요. 이제 남아 있는 가장 작은 수는 무엇일까요?');
  };
};

/* 피보나치: 풀밭의 토끼 */
W.seq = function (host, K) {
  var S = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144], hide = { 4: 1, 5: 1, 7: 1, 9: 1, 11: 1 };
  var rab = function (big) { var s = big ? 1 : .62, c = big ? '#C99C70' : '#FBF4E8'; return '<svg class="rb' + (big ? '' : ' s') + '" viewBox="0 0 74 46"><use href="#yrab" x="0" color="' + c + '"/><use href="#yrab" x="30" color="' + c + '"/></svg>' };
  host.innerHTML = '<svg width="0" height="0" style="position:absolute"><g id="yrab"><ellipse cx="18" cy="43" rx="17" ry="3" fill="#33402b" opacity=".25"/><ellipse cx="15" cy="32" rx="13" ry="10" fill="currentColor"/><circle cx="3.500" cy="34" r="4.500" fill="#fff"/><circle cx="27" cy="23" r="8" fill="currentColor"/><ellipse cx="23" cy="9" rx="3" ry="9" fill="currentColor" transform="rotate(-12 23 9)"/><ellipse cx="30" cy="9" rx="3" ry="9" fill="currentColor" transform="rotate(8 30 9)"/><ellipse cx="30" cy="9" rx="1.300" ry="6" fill="#E6B5AC" transform="rotate(8 30 9)"/><circle cx="30" cy="22" r="1.500" fill="#3a2c26"/><ellipse cx="23" cy="40" rx="7" ry="3" fill="currentColor"/></g></svg><div class="mo">' + S.map(function (v, i) {
    var ad = i ? S[i - 1] : 0, r = ''; if (i < 6) { for (var k = 0; k < v; k++) r += rab(k < ad) }
    return '<div class="' + (i < 6 ? 'pic' : '') + '"><i>' + (i + 1) + '달</i>' + (i < 6 ? '<span>' + r + '</span>' : '') + (hide[i] ? '<b class="nf" data-v="' + v + '"></b>' : '<b>' + v + '</b>') + '</div>'
  }).join('') + '</div>';
  K.h('토끼 한 쌍은<br>열두 달 뒤 몇 쌍일까?'); K.say('흰 토끼는 갓 태어난 쌍, 갈색 토끼는 어른 쌍이에요. 한 달이 지나면 흰 토끼는 어른이 되고, 어른은 달마다 새끼 한 쌍을 낳아요. 5달째는 <b>모두 몇 쌍</b>일까요?');
  K.num(null, '', function () { K.say('열두 달째에는 <b>144쌍</b>! 지난달의 토끼에, 새로 태어난 만큼(그 앞 달의 토끼 수)을 더하면 다음 달이 돼요.', 'ok'); K.done() }, function (i) { return ['지난달 3쌍은 그대로 있고, 그 앞 달에 있던 2쌍이 새끼를 낳아요.', '바로 앞 두 달의 수를 더해 보세요: 3 + 5', '8과 13을 더해 보세요.', '21과 34를 더해 보세요.', '55와 89를 더해 보세요.'][i] }, function (i) { if (i === 0) K.say('맞아요, 5쌍! 어른 3쌍과 새끼 2쌍이에요. 다음 달은요?', 'ok'); else if (i === 1) K.say('맞아요! 앞의 두 달을 더하면 다음 달이 되네요. 나머지도 채워 보세요.', 'ok') });
};

/* 파스칼: 놋쇠 단추 삼각형 */
W.pascal = function (host, K) {
  var A = [[1]], hide = { '2,1': 1, '3,1': 1, '4,2': 1, '4,3': 1, '5,2': 1, '5,3': 1, '6,1': 1, '6,3': 1, '6,4': 1, '7,2': 1, '7,3': 1, '7,5': 1 }, r, j;
  for (r = 1; r < 8; r++) { A[r] = [1]; for (j = 1; j < r; j++) A[r][j] = A[r - 1][j - 1] + A[r - 1][j]; A[r][r] = 1 }
  host.innerHTML = '<div class="ps">' + A.map(function (R, r) { return '<div>' + R.map(function (v, j) { return hide[r + ',' + j] ? '<b class="nf" data-v="' + v + '" data-r="' + r + '" data-j="' + j + '"></b>' : '<b>' + v + '</b>' }).join('') + '<i>' + Math.pow(2, r) + '</i></div>' }).join('') + '</div>';
  var ps = host.firstChild, F = [].slice.call(host.querySelectorAll('.nf'));
  K.h('수를 삼각형으로<br>쌓으면 무엇이 보일까?'); K.say('양 끝은 언제나 1이에요. 안쪽 수는 <b>바로 위 두 수를 더한 수</b>예요. 빈 단추를 채워 보세요.');
  K.num(null, '', function () { ps.classList.add('sum'); K.say('다 채웠어요! 오른쪽에 줄마다 <b>모두 더한 수</b>를 적었어요. 1, 2, 4, 8, … 다음 줄로 갈수록 두 배씩 커지네요.', 'ok'); K.done() }, function (i) { var f = F[i], r = +f.dataset.r, j = +f.dataset.j; return '바로 위에 있는 두 수는? ' + A[r - 1][j - 1] + ' + ' + A[r - 1][j] });
};

/* 최석정: 한지 위의 라틴 방진 */
W.latin = function (host, K) {
  var fix = { '00': 1, '01': 2, '11': 3 }, cur = {}, B = [['가', '나', '다'], ['다', '가', '나'], ['나', '다', '가']], ok = false; for (var k in fix) cur[k] = fix[k];
  host.innerHTML = '<div class="lt"><div class="bd a" role="group" aria-label="셋씩 세 줄 판"></div><div class="bd b" aria-hidden="true"></div></div>'; var L = host.firstChild, a = L.firstChild, b = L.lastChild;
  function clash(y, x) { var v = cur['' + y + x]; if (!v) return false; for (var i = 0; i < 3; i++) if (i !== x && cur['' + y + i] === v || i !== y && cur['' + i + x] === v) return true; return false }
  function draw() { var h = '', full = true, bad = false; for (var y = 0; y < 3; y++) for (var x = 0; x < 3; x++) { var v = cur['' + y + x], c = clash(y, x); if (!v) full = false; if (c) bad = true; h += '<button type="button" data-k="' + y + x + '" class="' + (fix['' + y + x] ? 'fx ' : '') + (c ? 'no ' : '') + (v ? 'v' + v : '') + '">' + (v || '') + '</button>' } a.innerHTML = h; return full && !bad ? 2 : bad ? 1 : 0 }
  b.innerHTML = B.map(function (R) { return R.map(function (t) { return '<span>' + t + '</span>' }).join('') }).join('');
  K.h('줄마다 같은 수가<br>겹치지 않게 놓으려면?'); K.say('가로줄마다, 세로줄마다 1, 2, 3이 한 번씩만 들어가게 해요. 빈칸을 누를 때마다 수가 바뀌어요.'); draw();
  a.onclick = function (e) {
    var t = e.target.closest('button'); if (!t || ok || t.classList.contains('fx')) return; var i = t.dataset.k; cur[i] = ((cur[i] || 0) + 1) % 4; var r = draw(); a.querySelector('[data-k="' + i + '"]').focus({ preventScroll: true });
    if (r === 1) K.say('붉은 칸은 같은 줄에 같은 수가 또 있어요.', 'bad'); else if (r === 2) { ok = true; K.say('라틴 방진이에요! 최석정은 이런 방진 <b>두 개를 겹쳐</b> 보았어요. 겹쳐 볼까요?', 'ok'); L.classList.add('two'); K.btn([{ t: '두 판 겹치기', go: 1, f: function () { L.classList.add('on'); K.btn([]); setTimeout(function () { K.say('1가, 2나, 3다, 2다, … 아홉 칸의 짝이 <b>모두 달라요</b>. 이것이 직교 라틴 방진이에요. 최석정은 9 × 9 크기로 만들어 책에 남겼어요.', 'ok'); K.done() }, K.still ? 0 : 900) } }]) } else K.say('좋아요. 남은 칸도 채워 보세요.');
  };
};

/* 오일러: 다리 일곱 개 → 한붓그리기 */
var EFIG = [
  { nm: '봉투', p: [[70, 60], [330, 60], [330, 260], [70, 260]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]] },
  { nm: '창문', p: [[70, 60], [330, 60], [330, 260], [70, 260]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]] },
  { nm: '지붕 있는 집', p: [[90, 130], [310, 130], [310, 300], [90, 300], [200, 30]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3], [0, 4], [4, 1]] },
  { nm: '별', p: [[200, 20], [292, 300], [50, 126], [350, 126], [108, 300]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] }];
W.euler = function (host, K) {
  var LAND = ['북쪽 땅', '남쪽 땅', '섬', '동쪽 땅'], AT = [[400, 70], [400, 505], [330, 290], [760, 290]], BR = [[0, 2, 250, 178, 262, 240], [0, 2, 410, 178, 398, 240], [1, 2, 250, 402, 262, 340], [1, 2, 410, 402, 398, 340], [2, 3, 470, 290, 625, 290], [0, 3, 700, 160, 712, 226], [1, 3, 700, 420, 712, 354]];
  var at = -1, used = [], tries = 0, svg, home = '<g><rect x="-14" y="-16" width="28" height="18" fill="#C98C6A"/><path d="M-18 -16L0 -30L18 -16Z" fill="#8d4f3c"/></g>', cnt = false;
  function map() {
    var s = '<rect x="-1400" y="-500" width="3400" height="1600" fill="#EADDBB"/><path d="M-1400 210Q-700 120 -40 170Q160 120 330 186T640 168Q800 130 940 150Q1200 190 1800 130V230Q1200 290 940 250Q850 200 720 224Q620 236 620 290T720 356Q850 380 940 330Q1300 400 1800 320V420Q1300 480 940 430Q800 450 640 412T330 394Q160 460 -40 410Q-700 360 -1400 450Z" fill="#8FBBCB"/><ellipse cx="330" cy="290" rx="160" ry="66" fill="#E2D2A2"/><ellipse cx="330" cy="290" rx="160" ry="66" fill="none" stroke="#6d9caf" stroke-width="4" opacity=".6"/>';
    [[90, 70], [140, 90], [190, 64], [540, 80], [590, 100], [640, 74], [120, 510], [170, 530], [220, 500], [560, 510], [610, 532], [280, 280], [385, 300], [820, 270], [850, 310]].forEach(function (p) { s += '<g transform="translate(' + p + ')">' + home + '</g>' });
    BR.forEach(function (b, i) { var u = used.indexOf(i) >= 0, can = at < 0 || !u && (b[0] === at || b[1] === at); s += '<g class="br' + (u ? ' u' : can && at >= 0 ? ' can' : '') + '" data-b="' + i + '" role="button" tabindex="' + (can ? 0 : -1) + '" aria-label="' + LAND[b[0]] + '과 ' + LAND[b[1]] + '을 잇는 다리' + (u ? ', 건넘' : '') + '"><path d="M' + b[2] + ' ' + b[3] + 'L' + b[4] + ' ' + b[5] + '" stroke="#000" stroke-opacity="0" stroke-width="72"/><path d="M' + b[2] + ' ' + b[3] + 'L' + b[4] + ' ' + b[5] + '" stroke="#5a3a1c" stroke-width="34"/><path class="pk" d="M' + b[2] + ' ' + b[3] + 'L' + b[4] + ' ' + b[5] + '" stroke-width="25"/><path d="M' + b[2] + ' ' + b[3] + 'L' + b[4] + ' ' + b[5] + '" stroke="#5a3a1c" stroke-width="25" stroke-dasharray="2 9" opacity=".45"/></g>' });
    LAND.forEach(function (n, i) { var p = AT[i]; s += '<g class="ld" data-l="' + i + '" role="button" tabindex="' + (at < 0 ? 0 : -1) + '" aria-label="' + n + '"><rect x="' + (p[0] - 76) + '" y="' + (p[1] - 34) + '" width="152" height="60" fill="#000" fill-opacity="0"/><text x="' + p[0] + '" y="' + (p[1] + 9) + '" text-anchor="middle" font-size="28" fill="#6b4c2c">' + n + '</text></g>'; if (cnt) s += '<g transform="translate(' + (p[0] + (i === 3 ? 0 : 92)) + ' ' + (p[1] + (i === 3 ? 44 : 0)) + ')"><circle r="24" fill="#B8432F"/><text y="10" text-anchor="middle" font-size="28" fill="#fff">' + [3, 3, 5, 3][i] + '</text></g>' });
    if (at >= 0) { var q = AT[at]; s += '<g class="me" transform="translate(' + (q[0] - 92) + ' ' + (q[1] + 4) + ')"><ellipse cy="14" rx="16" ry="5" opacity=".25"/><path d="M0 12C-22 -12 -20 -38 0 -38S22 -12 0 12Z" fill="#B8432F"/><circle cy="-18" r="8" fill="#fff"/></g>' }
    svg.innerHTML = s;
  }
  host.innerHTML = '<svg class="fig map" viewBox="' + (K.tall ? '160 10 720 550' : '0 0 900 580') + '"></svg>'; svg = host.firstChild; svg.onkeydown = key;
  function reset() { at = -1; used = []; map(); K.say('어느 땅에서 출발할까요? 땅 이름을 눌러 보세요.'); K.btn([]) }
  svg.onclick = function (e) {
    var l = e.target.closest('[data-l]'), b = e.target.closest('[data-b]'); if (cnt) return;
    if (at < 0) { if (l) { at = +l.dataset.l; map(); K.say('다리를 눌러 건너요. 한 번 건넌 다리는 다시 못 건너요.') } return }
    if (!b) return; var i = +b.dataset.b, q = BR[i]; if (used.indexOf(i) >= 0) return K.say('이미 건넌 다리예요.', 'bad'); if (q[0] !== at && q[1] !== at) return K.say('지금 있는 땅에 이어진 다리가 아니에요.', 'bad');
    used.push(i); at = q[0] === at ? q[1] : q[0]; map(); var left = BR.some(function (q, j) { return used.indexOf(j) < 0 && (q[0] === at || q[1] === at) });
    if (left) return K.say('다리 7개 가운데 <b>' + used.length + '개</b>를 건넜어요.');
    tries++; K.say('막혔어요. ' + used.length + '개를 건너고 ' + (7 - used.length) + '개가 남았어요.' + (tries > 1 ? ' 정말 길이 있을까요?' : ' 다른 길로 다시 가 볼까요?'), 'bad');
    K.btn([{ t: '다시 산책하기', go: tries < 2, f: reset }].concat(tries > 1 ? [{ t: '오일러처럼 다리 세어 보기', go: 1, f: count }] : []));
  };
  function count() { cnt = true; at = -1; used = []; map(); K.say('땅마다 이어진 다리의 수예요. 어떤 땅을 지나가려면 들어오는 다리와 나가는 다리가 <b>짝</b>이 되어야 해요. 그런데 네 땅 모두 홀수예요. 그래서 그런 길은 <b>없어요</b>!', 'ok'); K.btn([{ t: '이제 그림으로 해 보기', go: 1, f: function () { fig(0) } }]) }
  function fig(n) {
    var F = EFIG[n], path = [], ue = [], show = false, end = false, deg = F.p.map(function (_, i) { return F.e.filter(function (e) { return e[0] === i || e[1] === i }).length }), odd = deg.filter(function (d) { return d % 2 }).length, can = odd === 0 || odd === 2;
    svg.setAttribute('viewBox', '10 -20 380 360'); svg.setAttribute('class', 'fig one'); K.h('한 번에 그릴 수 있을까?');
    function draw() { svg.innerHTML = F.e.map(function (e, i) { var a = F.p[e[0]], b = F.p[e[1]]; return '<path d="M' + a + 'L' + b + '" stroke="' + (ue.indexOf(i) >= 0 ? '#B8432F' : '#a9987a') + '" stroke-width="' + (ue.indexOf(i) >= 0 ? 11 : 7) + '" stroke-linecap="round"/>' }).join('') + F.p.map(function (p, i) { var on = path[path.length - 1] === i, o = show && deg[i] % 2; return '<g data-n="' + i + '" role="button" tabindex="0" aria-label="' + (i + 1) + '번 점"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="34" fill="#000" fill-opacity="0"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (on ? 21 : 17) + '" fill="' + (on ? '#B8432F' : o ? '#E8A83A' : '#2F3B45') + '" stroke="#fff" stroke-width="4"/>' + (show ? '<text x="' + p[0] + '" y="' + (p[1] + 7) + '" text-anchor="middle" font-size="20" fill="#fff">' + deg[i] + '</text>' : '') + '</g>' }).join('') }
    function bt() { K.btn([{ t: '한 번에 못 그려요', f: function () { judge(false) } }, { t: '처음부터', f: function () { path = []; ue = []; draw() } }]) }
    function judge(yes) {
      if (yes !== can) { show = true; draw(); K.say('점마다 이어진 선의 수를 적었어요. 홀수인 점이 ' + (odd ? odd + '개뿐이에요. 홀수인 점에서 시작해 보세요.' : '하나도 없어요. 어디서 시작해도 돼요.'), 'bad'); return }
      end = show = true; draw(); K.say((can ? '한 번에 그렸어요! 홀수인 점이 ' + (odd ? '2개라서, 하나에서 시작해 다른 하나에서 끝나요.' : '없어서 시작한 곳으로 돌아와요.') : '맞아요. 홀수인 점이 4개라서 한 번에 그릴 수 없어요.'), 'ok');
      if (n === EFIG.length - 1) { K.btn([]); K.say('맞아요! 이어진 선이 홀수인 점이 <b>0개 또는 2개</b>일 때만 한 번에 그릴 수 있어요.', 'ok'); K.done() } else K.btn([{ t: '이어서 (' + (n + 2) + ' / ' + EFIG.length + ')', go: 1, f: function () { fig(n + 1) } }])
    }
    svg.onclick = function (e) {
      var g = e.target.closest('[data-n]'); if (!g || end) return; var i = +g.dataset.n, l = path[path.length - 1]; if (!path.length) { path = [i]; return draw() } if (i === l) return;
      var k = -1; F.e.forEach(function (x, j) { if (ue.indexOf(j) < 0 && (x[0] === l && x[1] === i || x[1] === l && x[0] === i)) k = j }); if (k < 0) return K.say('그쪽으로는 남은 선이 없어요.', 'bad');
      ue.push(k); path.push(i); draw(); if (ue.length === F.e.length) return judge(true);
      if (!F.e.some(function (x, j) { return ue.indexOf(j) < 0 && (x[0] === i || x[1] === i) })) K.say('막혔어요. 처음부터 다시 그려 보거나, 못 그릴 것 같으면 ‘한 번에 못 그려요’를 눌러요.', 'bad');
    };
    draw(); bt(); K.say('점을 차례로 눌러 선을 그어요. 같은 선은 두 번 못 지나가요.');
  }
  K.h('다리 일곱 개를<br>한 번씩만 건널 수 있을까?'); reset();
};

/* 소피 제르맹: 편지 봉투 */
W.multi = function (host, K) {
  var N = [2, 3, 5, 7, 11, 13, 17, 19, 23], st = {}, open = -1, pr = function (n) { for (var d = 2; d * d <= n; d++) if (n % d === 0) return d; return 0 };
  function draw() { host.innerHTML = '<div class="ev">' + N.map(function (p, i) { var q = 2 * p + 1, s = st[i]; return '<div class="' + (s ? 'z' + s : open === i ? 'op' : '') + '"><button type="button" class="en" data-i="' + i + '"' + (s ? ' disabled' : '') + '><b>' + p + '</b>' + (s ? '<i>' + (s === 1 ? q + '도 소수' : q + ' = ' + pr(q) + ' × ' + q / pr(q)) + '</i>' : '') + '</button>' + (open === i && !s ? '<span class="lt2"><u>2 × ' + p + ' + 1 = <b>' + q + '</b></u><button type="button" data-a="1">소수</button><button type="button" data-a="2">소수 아님</button></span>' : '') + '</div>' }).join('') + '</div>' }
  K.h('두 배 하고 1을 더해도<br>또 소수일까?'); K.say('봉투마다 소수가 하나씩 적혀 있어요. 봉투를 열어 <b>2배 하고 1을 더한 수</b>도 소수인지 가려 보세요.'); draw();
  host.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { open = +b.dataset.i; draw(); var t = host.querySelector('[data-a]'); if (t) t.focus({ preventScroll: true }); return K.say('1과 자기 자신 말고 나누어떨어지는 수가 있는지 찾아보세요.') }
    var q = 2 * N[open] + 1, d = pr(q), a = d ? 2 : 1; if (+b.dataset.a !== a) return K.say(d ? J(q, '은', '는') + ' ' + d + (d === 3 ? '으로' : '로') + ' 나누어떨어져요.' : J(q, '은', '는') + ' 2, 3, 5로 나누어떨어지지 않아요. 다시 생각해 보세요.', 'bad');
    st[open] = a; open = -1; draw(); var c = Object.keys(st).length;
    if (c < 9) return K.say(a === 1 ? '맞아요! ' + q + '도 소수라서 붉은 도장을 찍었어요.' : '맞아요. ' + q + ' = ' + d + ' × ' + q / d + '라서 소수가 아니에요.', 'ok');
    K.say('다 가렸어요! 도장이 찍힌 <b>2, 3, 5, 11, 23</b>이 ‘소피 제르맹 소수’예요.', 'ok'); K.done();
  };
};

/* 가우스: 칠판의 두 계단 */
W.gauss = function (host, K) {
  var n = 10, step = 0, svg, Q = [10, 50, 100];
  host.innerHTML = '<div class="bb"><svg class="fig" viewBox="0 0 760 470"></svg></div>'; svg = host.querySelector('svg');
  function draw(join) {
    var w = Math.min(30, 330 / n), h = Math.min(32, 350 / (n + 1)), s = '', x0 = join ? 215 : 30, i, k, r = n > 20 ? 'shape-rendering="crispEdges"' : 'stroke="#2C4038" stroke-width="2"', gr = n <= 20;
    for (i = 1; i <= n; i++) { s += '<rect x="' + (x0 + (i - 1) * w) + '" y="' + (400 - i * h) + '" width="' + w + '" height="' + i * h + '" fill="#F2C75C" ' + r + '/>'; for (k = 1; gr && k < i; k++) s += '<path d="M' + (x0 + (i - 1) * w) + ' ' + (400 - k * h) + 'h' + w + '" stroke="#2C4038" stroke-width="1.500"/>'; var m = n + 1 - i, bx = join ? x0 + (i - 1) * w : 400 + (i - 1) * w, by = join ? 400 - (n + 1) * h : 400 - m * h; s += '<rect x="' + bx + '" y="' + by + '" width="' + w + '" height="' + m * h + '" fill="#F4F1E6" ' + r + '/>'; for (k = 1; gr && k < m; k++) s += '<path d="M' + bx + ' ' + (by + k * h) + 'h' + w + '" stroke="#2C4038" stroke-width="1.500"/>'; if (n <= 12) s += '<text x="' + (x0 + (i - .5) * w) + '" y="430" text-anchor="middle" font-size="21" fill="#F2C75C">' + i + '</text>' + (join ? '' : '<text x="' + (bx + w / 2) + '" y="430" text-anchor="middle" font-size="21" fill="#F4F1E6">' + m + '</text>') }
    if (join) s += '<text x="' + (x0 + n * w + 22) + '" y="' + (400 - (n + 1) * h / 2 + 10) + '" font-size="30" fill="#fff">' + (n + 1) + '칸</text><text x="' + (x0 + n * w / 2) + '" y="462" text-anchor="middle" font-size="26" fill="#fff">' + n + '줄</text>'; else s += '<text x="30" y="40" font-size="28" fill="#fff">1부터 ' + n + '까지, 그리고 거꾸로</text>';
    svg.innerHTML = s;
  }
  function ask() { n = Q[step]; draw(true); K.num([n + 1, n, (n + 1) * n / 2], '{} × {} ÷ 2 = {}', function () {
    step++; if (step > 2) { K.say('1부터 100까지는 <b>5050</b>! 하나씩 더하지 않고도 금방 알아냈어요.', 'ok'); return K.done() }
    K.say('맞아요. 1부터 ' + n + '까지의 합은 ' + (n + 1) * n / 2 + '예요.', 'ok'); K.btn([{ t: '1부터 ' + Q[step] + '까지는?', go: 1, f: function () { K.say('이번에는 1부터 <b>' + Q[step] + '</b>까지예요. 같은 방법으로 해 보세요.'); ask() } }]) }, function (i) { return ['가장 작은 수 1과 가장 큰 수 ' + n + '을 더해 보세요.', '한 줄에 하나씩, 모두 ' + n + '줄이에요.', '앞의 두 수를 곱한 다음 반으로 나누어요.'][i] }) }
  K.h('1부터 100까지<br>금방 더하려면?'); draw(false); K.say('1부터 10까지 쌓은 노란 계단과, 거꾸로 쌓은 흰 계단이에요. 두 계단을 맞물려 볼까요?');
  K.btn([{ t: '계단 맞물리기', go: 1, f: function () { K.say('네모가 됐어요! 한 줄이 11칸씩, 모두 10줄이에요. 여기에는 1부터 10까지가 <b>두 번</b> 들어 있어요. 그러니 반으로 나누면?'); ask() } }]);
};

/* 에이다 러브레이스: 구멍 뚫린 카드 */
var RB = [{ s: [0, 4], g: [4, 4], k: [[2, 4], [2, 3]] }, { s: [0, 0], g: [4, 4], k: [[1, 1], [2, 2], [3, 3], [1, 3], [3, 1]] }, { s: [0, 4], g: [4, 0], k: [[1, 4], [1, 3], [1, 2], [3, 0], [3, 1], [3, 2]] }], RD = { u: [0, -1, '위로', 0], d: [0, 1, '아래로', 180], l: [-1, 0, '왼쪽', 270], r: [1, 0, '오른쪽', 90] };
W.robot = function (host, K) {
  var lv = 0, cmd = [], pos, run = -1, busy = false, ar = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate(' + RD[k][3] + ' 12 12)" d="M12 20V5M5.500 11L12 4.500L18.500 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  host.innerHTML = '<div class="rv"><div class="rg" aria-label="로봇이 다니는 판"></div><div class="rc"><div class="cd" aria-live="polite"></div><div class="dp">' + ['u', 'l', 'r', 'd'].map(function (k) { return '<button type="button" class="k' + k + '" data-c="' + k + '" aria-label="' + RD[k][2] + '">' + ar(k) + '</button>' }).join('') + '</div><p><button type="button" data-a="go">실행</button><button type="button" data-a="bk">하나 빼기</button><button type="button" data-a="cl">모두 빼기</button></p></div></div>';
  var g = host.querySelector('.rg'), c = host.querySelector('.cd'); function rock(x, y) { return RB[lv].k.some(function (r) { return r[0] === x && r[1] === y }) }
  function draw() { var h = ''; for (var y = 0; y < 5; y++) for (var x = 0; x < 5; x++) h += '<span>' + (rock(x, y) ? '<svg viewBox="0 0 50 50">' + ROCK + '</svg>' : RB[lv].g[0] === x && RB[lv].g[1] === y ? '<svg viewBox="0 0 50 50">' + STAR + '</svg>' : '') + '</span>'; g.innerHTML = h + '<i style="left:' + pos[0] * 20 + '%;top:' + pos[1] * 20 + '%"><svg viewBox="0 0 50 50">' + BOT + '</svg></i>'; cards() }
  function cards() { c.innerHTML = cmd.length ? cmd.map(function (k, i) { return '<span class="' + (i === run ? 'on' : '') + '">' + ar(k) + '</span>' }).join('') : '<em>화살표를 눌러 카드를 넣어요</em>' }
  function start(i) { lv = i; cmd = []; run = -1; pos = RB[lv].s.slice(); draw(); K.say('로봇을 별까지 보내 주세요. 화살표 카드를 차례대로 넣고 ‘실행’을 눌러요. 바위는 지나갈 수 없어요.') }
  host.onclick = function (e) {
    var b = e.target.closest('button'); if (!b || busy) return; if (b.dataset.c) { if (cmd.length < 20) cmd.push(b.dataset.c); pos = RB[lv].s.slice(); run = -1; draw(); return }
    if (b.dataset.a === 'bk') { cmd.pop(); return cards() } if (b.dataset.a === 'cl') { cmd = []; return cards() } if (!cmd.length) return K.say('먼저 카드를 넣어 주세요.', 'bad');
    busy = true; pos = RB[lv].s.slice(); run = -1; draw(); var r = g.querySelector('i');
    (function go() {
      run++; if (run >= cmd.length) { busy = false; run = -1; var ok = pos[0] === RB[lv].g[0] && pos[1] === RB[lv].g[1]; if (!ok) return K.say('별에 닿지 않았어요. 카드를 고쳐 다시 실행해 보세요. 고치고 또 고치는 것이 프로그래밍이에요.', 'bad'); if (lv === 2) { K.say('세 판 모두 해냈어요! 기계가 할 일을 차례대로 적은 것, 이것이 <b>프로그램</b>이에요.', 'ok'); K.btn([]); return K.done() } K.say('별에 도착했어요! 카드 ' + cmd.length + '장으로 해냈어요.', 'ok'); return K.btn([{ t: '이어서 (' + (lv + 2) + ' / 3)', go: 1, f: function () { K.btn([]); start(lv + 1) } }]) }
      var d = RD[cmd[run]], x = pos[0] + d[0], y = pos[1] + d[1]; cards(); if (x < 0 || y < 0 || x > 4 || y > 4 || rock(x, y)) { busy = false; return K.say((run + 1) + '번째 카드(' + d[2] + ')에서 ' + (rock(x, y) ? '바위에 막혔어요.' : '판 밖으로 나가려고 했어요.') + ' 그 카드를 고쳐 보세요.', 'bad') }
      pos = [x, y]; r.style.left = x * 20 + '%'; r.style.top = y * 20 + '%'; setTimeout(go, K.still ? 60 : 420);
    })();
  };
  K.h('기계에게 할 일을<br>차례대로 알려 주려면?'); start(0);
};

/* 라마누잔: 택시 번호 */
W.cubes = function (host, K) {
  var pick = [], found = {}, h = ''; for (var i = 1; i <= 12; i++) h += '<button type="button" data-n="' + i + '" aria-pressed="false"><b>' + i + '</b><i>' + i * i * i + '</i></button>';
  host.innerHTML = '<div class="tx"><div class="pl2"><span></span><b>1729</b></div><div class="cb">' + h + '</div></div>'; var p = host.querySelector('.pl2 span');
  function show() { var a = pick[0], b = pick[1]; each(host, '.cb button', function (x) { x.setAttribute('aria-pressed', pick.indexOf(+x.dataset.n) >= 0) }); p.textContent = !a ? '? + ? =' : !b ? a * a * a + ' + ? =' : a * a * a + ' + ' + b * b * b + ' = ' + (a * a * a + b * b * b) }
  K.h('택시 번호 1729는<br>정말 재미없는 수일까?'); K.say('카드 아래 수는 위의 수를 <b>세 번 곱한 수</b>예요(2라면 2 × 2 × 2 = 8). 두 카드를 골라 더하면 1729가 되는 짝을 <b>두 가지</b> 찾아보세요.'); show();
  host.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; var n = +b.dataset.n, j = pick.indexOf(n); if (pick.length === 2) { pick = [n] } else if (j >= 0) pick = []; else pick.push(n); show(); if (pick.length < 2) return K.say('한 장 더 골라 보세요. 1729에서 ' + (pick.length ? J(n * n * n, '을', '를') + ' 빼면 얼마일까요?' : '얼마가 모자랄까요?'));
    var a = Math.min(pick[0], pick[1]), c = Math.max(pick[0], pick[1]), s = a * a * a + c * c * c; if (s !== 1729) return K.say(s > 1729 ? '1729보다 ' + (s - 1729) + '만큼 커요.' : '1729보다 ' + (1729 - s) + '만큼 작아요.', 'bad');
    var again = found[a]; found[a] = 1; [a, c].forEach(function (v) { host.querySelector('[data-n="' + v + '"]').classList.add('ok') }); if (found[1] && found[9]) { K.say('두 가지를 모두 찾았어요! 1과 12, 9와 10이에요. 두 세제곱수의 합으로 <b>두 가지 방법</b>으로 나타낼 수 있는 가장 작은 수가 바로 1729예요.', 'ok'); return K.done() }
    K.say(again ? '이 짝은 벌써 찾았어요. 다른 짝도 있어요.' : '찾았어요! 하나가 더 있어요.', again ? '' : 'ok');
  };
};

/* 미르자하니: 당구대 */
var TB = [[3, 2], [4, 3], [5, 2], [4, 2], [5, 3], [6, 4]];
function bill(w, h) { var x = 0, y = 0, dx = 1, dy = 1, p = [[0, 0]]; for (var i = 0; i < 200; i++) { x += dx; y += dy; var ex = x === 0 || x === w, ey = y === 0 || y === h; p.push([x, y]); if (ex && ey) break; if (ex) dx = -dx; if (ey) dy = -dy } return p }
function bend(w, h) { var p = bill(w, h), e = p[p.length - 1]; return e[0] === w ? e[1] === h ? 'tr' : 'br' : 'tl' }
W.billiard = function (host, K) {
  var t = 0, right = 0, busy = false, CN = { tl: '왼쪽 위', tr: '오른쪽 위', br: '오른쪽 아래' }, svg; host.innerHTML = '<svg class="fig" viewBox="0 0 700 520"></svg>'; svg = host.firstChild; svg.onkeydown = key;
  function draw(k, end) {
    var w = TB[t][0], h = TB[t][1], s = Math.min(560 / w, 380 / h), W2 = w * s, H2 = h * s, x0 = 350 - W2 / 2, y0 = 260 - H2 / 2, X = function (q) { return x0 + q[0] * s }, Y = function (q) { return y0 + H2 - q[1] * s }, b, i, p = bill(w, h);
    b = '<rect x="' + (x0 - 42) + '" y="' + (y0 - 34) + '" width="' + (W2 + 84) + '" height="' + (H2 + 84) + '" rx="26" fill="#000" opacity=".25"/><rect x="' + (x0 - 42) + '" y="' + (y0 - 42) + '" width="' + (W2 + 84) + '" height="' + (H2 + 84) + '" rx="26" fill="#6E4526"/><rect x="' + (x0 - 42) + '" y="' + (y0 - 42) + '" width="' + (W2 + 84) + '" height="' + (H2 + 84) + '" rx="26" fill="url(#ydn)"/><rect x="' + x0 + '" y="' + y0 + '" width="' + W2 + '" height="' + H2 + '" fill="#2F8A73"/>';
    for (i = 1; i < w; i++) b += '<path d="M' + (x0 + i * s) + ' ' + y0 + 'v' + H2 + '" stroke="#fff" opacity=".28" stroke-width="2"/>'; for (i = 1; i < h; i++) b += '<path d="M' + x0 + ' ' + (y0 + i * s) + 'h' + W2 + '" stroke="#fff" opacity=".28" stroke-width="2"/>';
    [['', 0, 0], ['br', w, 0], ['tl', 0, h], ['tr', w, h]].forEach(function (c) { var q = [c[1], c[2]]; b += '<g ' + (c[0] && !k ? 'class="ho" role="button" tabindex="0" data-c="' + c[0] + '" aria-label="' + CN[c[0]] + ' 구멍"' : '') + '><circle cx="' + X(q) + '" cy="' + Y(q) + '" r="46" fill="#000" fill-opacity="0"/><circle class="rg2" cx="' + X(q) + '" cy="' + Y(q) + '" r="28" fill="#12241f" stroke="' + (end === c[0] && end ? '#F5C44B' : '#C9A777') + '" stroke-width="' + (end === c[0] && end ? 8 : 5) + '"/></g>' });
    var L = k ? p.slice(0, k) : [p[0]], q = L[L.length - 1]; b += '<polyline points="' + L.map(function (q) { return X(q) + ',' + Y(q) }).join(' ') + '" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round" opacity=".9"/>'; if (!k) b += '<path d="M' + X(p[0]) + ' ' + Y(p[0]) + 'l58 -58m-20 0h20v20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>';
    b += '<circle cx="' + X(q) + '" cy="' + Y(q) + '" r="19" fill="#FBF6E8"/><circle cx="' + X(q) + '" cy="' + Y(q) + '" r="19" fill="url(#yball)"/>'; svg.innerHTML = b;
  }
  function ask() { busy = false; draw(0); K.say('가로 ' + TB[t][0] + '칸, 세로 ' + TB[t][1] + '칸인 당구대예요. 비스듬히 친 공은 어느 구멍으로 들어갈까요? <b>구멍을 눌러</b> 맞혀 보세요. (' + (t + 1) + ' / ' + TB.length + ')'); K.btn([]) }
  svg.onclick = function (e) {
    var g = e.target.closest('[data-c]'); if (!g || busy) return; busy = true; var my = g.dataset.c, w = TB[t][0], h = TB[t][1], n = bill(w, h).length, k = 1, ans = bend(w, h); K.say('공이 굴러가요.');
    (function go() { k++; draw(k, k >= n ? ans : ''); if (k < n) return setTimeout(go, K.still ? 20 : 190); if (my === ans) right++; var last = t === TB.length - 1; K.say((my === ans ? '맞아요! ' : '아쉬워요. ') + CN[ans] + ' 구멍으로 들어갔어요.' + (last ? ' 여섯 판 가운데 ' + right + '번 맞혔어요. 비밀은 <b>칸 수</b>에 있어요. 가로와 세로를 같은 수로 나눌 수 있는 만큼 나눈 뒤, 둘 다 홀수면 오른쪽 위, 가로만 짝수면 오른쪽 아래, 세로만 짝수면 왼쪽 위예요.' : ''), my === ans ? 'ok' : 'bad'); if (last) { K.btn([]); K.done() } else K.btn([{ t: '이어서', go: 1, f: function () { t++; ask() } }]) })();
  };
  K.h('벽에 튕기는 공은<br>어디로 갈까?'); ask();
};

/* 허준이: 집 세 채 칠하기 */
W.color = function (host, K) {
  var C = { r: ['빨강', '#D9604E'], y: ['노랑', '#E5B23C'], b: ['파랑', '#4B86B4'] }, pen = 'r', cur = ['', '', ''], got = {}, O = ['r', 'y', 'b'];
  function hs(x, w, h, c, i) { return '<g' + (i == null ? '' : ' role="button" tabindex="0" data-i="' + i + '" aria-label="' + (i + 1) + '번 집' + (cur[i] ? ', ' + C[cur[i]][0] : '') + '"') + '><path d="M' + (x - 6) + ' ' + (300 - h) + 'L' + (x + w / 2) + ' ' + (300 - h - 62) + 'L' + (x + w + 6) + ' ' + (300 - h) + 'Z" fill="#4c5661"/><rect x="' + x + '" y="' + (300 - h) + '" width="' + w + '" height="' + h + '" fill="' + (c || '#FBF7EC') + '"/><rect x="' + x + '" y="' + (300 - h) + '" width="' + w + '" height="' + h + '" fill="url(#yside)"/>' + [.17, .6].map(function (q) { return '<rect x="' + (x + w * q) + '" y="' + (300 - h + 30) + '" width="' + w * .23 + '" height="44" rx="3" fill="#FFF3CC" stroke="#fff" stroke-width="4"/>' }).join('') + '<rect x="' + (x + w * .37) + '" y="' + 232 + '" width="' + w * .26 + '" height="68" rx="4" fill="#3f3328"/><circle cx="' + (x + w * .57) + '" cy="268" r="3" fill="#E8C468"/></g>' }
  host.innerHTML = '<div class="hu"><svg class="fig" viewBox="0 0 480 312"></svg><div class="pt" role="group" aria-label="물감">' + O.map(function (k) { return '<button type="button" data-p="' + k + '" style="--c:' + C[k][1] + '">' + C[k][0] + '</button>' }).join('') + '</div><div class="ga"></div></div>'; var svg = host.querySelector('svg'), ga = host.querySelector('.ga'); svg.onkeydown = key;
  function draw() { svg.innerHTML = '<ellipse cx="240" cy="302" rx="230" ry="9" opacity=".18"/>' + [176, 214, 158].map(function (h, i) { return hs(36 + i * 136, 136, h, cur[i] && C[cur[i]][1], i) }).join(''); each(host, '[data-p]', function (b) { b.setAttribute('aria-pressed', b.dataset.p === pen) });
    ga.innerHTML = O.map(function (a) { var L = Object.keys(got).filter(function (k) { return k[0] === a }), s = ''; for (var i = 0; i < 4; i++) s += '<span>' + (L[i] ? L[i].split('').map(function (k) { return '<i style="background:' + C[k][1] + '"></i>' }).join('') : '') + '</span>'; return '<div>' + s + '</div>' }).join('') }
  host.onclick = function (e) {
    var p = e.target.closest('[data-p]'), g = e.target.closest('[data-i]'); if (p) { pen = p.dataset.p; return draw() } if (!g) return; var i = +g.dataset.i; if (cur.indexOf('') < 0) cur = ['', '', '']; cur[i] = pen; draw(); var f = svg.querySelector('[data-i="' + i + '"]'); if (f && document.activeElement !== document.body) f.focus({ preventScroll: true }); if (cur.indexOf('') >= 0) return;
    if (cur[0] === cur[1] || cur[1] === cur[2]) return K.say('붙어 있는 집끼리 색이 같아요. 한 채를 다른 색으로 칠해 보세요.', 'bad'), cur[cur[0] === cur[1] ? (i === 0 ? 1 : 0) : (i === 2 ? 1 : 2)] = '', draw(); var k = cur.join(''); if (got[k]) return K.say('이 방법은 벌써 찾았어요. 다르게 칠해 보세요.', 'bad'); got[k] = 1; draw(); var n = Object.keys(got).length;
    if (n < 12) return K.say('새로운 방법이에요! 지금까지 <b>' + n + '가지</b>를 찾았어요.' + (n === 6 ? ' 첫째 집의 색을 하나로 정해 두고 차례로 찾아보면 빠뜨리지 않아요.' : ''), 'ok'); K.say('열두 가지를 모두 찾았어요! 첫째 집 3가지, 둘째 집 2가지, 셋째 집 2가지라서 3 × 2 × 2 = <b>12</b>예요.', 'ok'); K.done();
  };
  K.h('이웃한 집을 다른 색으로<br>칠하는 방법은 몇 가지?'); K.say('색을 고르고 집을 눌러 칠해요. <b>붙어 있는 집끼리는 색이 달라야</b> 해요. 모두 몇 가지나 있을까요?'); draw();
};
if (typeof module !== 'undefined') module.exports = { EFIG: EFIG, RB: RB, RD: RD, TB: TB, bend: bend };
