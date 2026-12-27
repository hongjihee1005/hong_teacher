/* 글쓰기 첫걸음(1·2학년). 화면 하나에 물음 하나, 고른 말이 아래 칸에 들어감. 글감과 물음은 data.js */
(function () {
  const D = document, $ = i => D.getElementById(i), M = $('main'), KEY = 'hj-writing1-v1';
  let db = { g: 1, w: {} }, W = null, t = null, sq = 0, lock = 0, last = [];
  try { db = Object.assign(db, JSON.parse(localStorage.getItem(KEY))) } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch (e) { } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
  /* 목소리 */
  const au = new Audio(); let vq = 0; const wait = ms => new Promise(r => setTimeout(r, ms));
  async function say(...L) {
    const my = ++vq; au.pause(); L = L.filter(Boolean); L.forEach(x => { if (!VO[x]) console.warn('녹음 없음: ' + x) }); if (db.mute) return wait(350);
    for (const x of L) { if (my !== vq || !VO[x]) return; await new Promise(r => { const e = () => { clearTimeout(z); r() }, z = setTimeout(e, 9000); au.src = 'voice/' + VO[x] + '.mp3'; au.onended = au.onerror = e; au.play().catch(() => setTimeout(e, 400)) }) }
  }
  /* 원고지 칸: 마침표와 쉼표는 한 칸, 그 뒤와 줄 처음은 비우지 않음. 줄 처음에 부호가 오면 앞 칸에 함께 */
  function rows(P, n, ind) {   // P = 문단들. 빈칸으로 남길 자리는 □
    const R = []; P.forEach(p => {
      let r = ind ? [' '] : []; const c = [...p.replace(/([.,]) /g, '$1')];
      c.forEach(x => {
        if (r.length === n) { if (/[.,?!]/.test(x)) { r[n - 1] += x; return } R.push(r); r = []; if (x === ' ') return }
        if (x === ' ' && !r.length) return; r.push(x)
      }); while (r.length < n) r.push(''); R.push(r)
    }); return R
  }
  const cells = (R, c) => '<div class="won ' + (c || '') + '" style="--n:' + R[0].length + '">' + R.map(r => '<div>' + r.map(x => '<i' + (/^[.,]$/.test(x) ? ' class="d"' : '') + '>' + esc(x.replace(/[□ ]/g, '')) + '</i>').join('') + '</div>').join('') + '</div>';
  const GAP = '□□□□□□';
  /* 글: 문장마다 [글, 고칠 단계] */
  function text(w) {
    const T0 = T.find(x => x.id === w.t), s = w.s, v = i => s[i] === '' ? GAP : s[i] || '';
    if (T0.k === 'sen') return T0.a.map((a, i) => w.s[i] ? [a[1] + ' ' + a[2] + ' ' + a[3] + '.', i] : 0).filter(Boolean);
    if (T0.k === 'dia') return [[T0.o + '.', 0], ['나는 ' + v(1) + ' ' + v(2) + '.', 2], [v(3) + '.', 3]];
    if (T0.k === 'exp') return [[v(0) + ' ' + T0.o + '.', 0], ['먼저 ' + v(1) + '.', 1], ['그다음에 ' + v(2) + '.', 2], [v(3) + ' ' + v(4) + '.', 3], ['다음에는 ' + v(5) + '.', 5]];
    return [[v(0) + ' 소개합니다.', 0], [v(1) + '.', 1], [v(2) + '.', 2], [v(3) + ' 좋아합니다.', 3], [v(4) + '.', 4]]
  }
  /* 지금 쓰는 문장: 앞에서 정한 말과 비어 있는 자리 */
  function now(i, x) {
    const s = W.s, v = j => j === i ? (x || '') : s[j] || '';
    if (t.k === 'dia') return i < 3 ? '나는 ' + (v(1) || '□□□') + (i > 1 ? ' ' + (v(2) || '□□□□□') + '.' : '') : (v(3) || '□□□□□') + '.';
    if (t.k === 'exp') return [() => (v(0) || GAP) + ' ' + t.o + '.', () => '먼저 ' + (v(1) || GAP) + '.', () => '그다음에 ' + (v(2) || GAP) + '.', () => (v(3) || GAP) + ' ', () => (v(3) || GAP) + ' ' + (v(4) || '□□□□') + '.', () => '다음에는 ' + (v(5) || GAP) + '.'][i]();
    return i ? i === 3 ? (v(3) || GAP) + ' 좋아합니다.' : (v(i) || GAP) + '.' : (v(0) || '□□□') + ' 소개합니다.'
  }
  const J = w => text(w).map(x => x[0]).join(' ');
  /* 틀 */
  function top(name, i, n) { $('nm').textContent = name; $('dots').innerHTML = n ? Array.from({ length: n }, (_, j) => '<i' + (j < i ? ' class="on"' : j === i ? ' class="now"' : '') + '></i>').join('') : ''; $('dots').setAttribute('aria-label', n ? n + '걸음 가운데 ' + Math.min(n, i + 1) + '걸음' : ''); D.body.dataset.k = t ? t.k : 'home'; $('bk').hidden = !t; scrollTo(0, 0) }
  function show(h) { sq++; lock = 0; M.innerHTML = h; fit(); return sq }
  function ask(q, ...more) { last = [q, ...more]; const e = M.querySelector('h1'); if (e) { e.tabIndex = -1; e.focus({ preventScroll: true }) } return say(...last) }
  const Q = q => '<div class="q"><button class="sp" data-say aria-label="물음 다시 듣기">' + ICO.sp + '</button><h1>' + q + '</h1></div>';
  const pic = () => '<div class="pic">' + SC[t.id] + (t.k === 'sen' ? t.a.map((a, i) => '<button class="hot' + (W.s[i] ? ' ok' : '') + '" data-who="' + i + '" style="left:' + (a[0] / 4.8 - 13) + '%" aria-label="' + a[1].replace(/[이가]$/, '') + '"></button>').join('') : '') + '</div>';
  const strip = h => '<div class="strip" aria-live="polite">' + h + '</div>', line = s => { const n = Math.max(innerWidth < 760 ? 10 : 12, Math.min(innerWidth < 760 ? 10 : 22, [...s].length)); return cells(rows([s], n), 'now') };
  const put1 = x => { M.querySelector('.strip').innerHTML = line(x); fit() };
  /* 첫 화면 */
  let kk = { 1: 'sen', 2: 'exp' };
  function home() {
    t = W = null; const g = db.g; top('글쓰기 첫걸음'); const L = T.filter(x => x.k === kk[g]);
    show('<div class="hm"><header><h1 class="ttl">' + [...'글쓰기첫걸음'].map(c => '<span>' + c + '</span>').join('') + '</h1><nav aria-label="학년">' + [1, 2].map(n => '<button data-g="' + n + '"' + (n === g ? ' aria-current="true"' : '') + '>' + n + '학년</button>').join('') + [3, 4, 5, 6].map(n => '<a href="index.html#g' + n + '">' + n + '학년</a>').join('') + '</nav></header><div class="kd" role="group" aria-label="글 종류">' + Object.keys(KIND).filter(k => KIND[k].g === g).map(k => '<button data-kind="' + k + '" aria-pressed="' + (k === kk[g]) + '"><b>' + KIND[k].n + '</b><small>' + KIND[k].d + '</small></button>').join('') + '</div><ul class="tp">' + L.map(x => '<li><button data-t="' + x.id + '"><span class="ph">' + SC[x.id] + '</span><b>' + x.n + '</b>' + (db.w[x.id] ? '<small>쓴 글이 있어요</small>' : '') + '</button></li>').join('') + '</ul></div>'); D.body.dataset.k = kk[g]
  }
  function open(id) { t = T.find(x => x.id === id); W = db.w[id]; if (W) return end(); fresh() }
  function fresh() { W = { t: t.id, s: [], d: Date.now() }; if (t.k === 'sen') who(); else step(0) }
  const keep = () => { db.w[t.id] = W; save() };
  /* 그림 보고 문장 */
  const nd = () => t.a.filter((a, i) => W.s[i]).length;
  function who() {
    top(t.n, nd(), 3); const n = nd(), my = show('<div class="st"><div class="lf">' + pic() + '</div><div class="rt">' + Q(n ? '또 누구를 쓸까요? 그림에서 눌러 보세요.' : '누구를 쓸까요? 그림에서 눌러 보세요.') + (n ? '<button class="go" data-end>다 썼어요</button>' : '') + '</div></div>'); ask(M.querySelector('h1').textContent); return my
  }
  async function pick(i) {
    if (lock) return; const a = t.a[i]; lock = 1; M.querySelectorAll('.hot').forEach(b => b.classList.toggle('on', +b.dataset.who === i)); await part(i, 0, a)
  }
  async function part(i, j) {
    const a = t.a[i], h = a[1] + ' ' + (j ? a[2] + ' ' : ''), good = a[2 + j], bad = a[4 + j].match(j && /물을/.test(a[3]) ? /\S+ \S+/g : /\S+/g), gap = '□'.repeat(j ? Math.max(4, good.length + 1) : 4);
    top(t.n, nd(), 3); const my = show('<div class="st"><div class="lf">' + pic() + '</div><div class="rt">' + Q('그림을 보고 알맞은 말을 골라요.') + '<div class="op">' + shuf([good, ...bad]).map(x => '<button data-w="' + x + '">' + x + '</button>').join('') + '</div></div>' + strip(line(h + gap)) + '</div>');
    M.querySelector('[data-who="' + i + '"]').classList.add('on'); M.querySelectorAll('.hot').forEach(b => b.disabled = true);
    ask('그림을 보고 알맞은 말을 골라요.', j ? 0 : a[1]);
    M.querySelector('.op').onclick = async e => {
      const b = e.target.closest('button'); if (!b || lock) return; lock = 1;
      if (b.dataset.w !== good) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); await say(b.dataset.w, '그림을 다시 살펴보세요.'); if (my === sq) { lock = 0; b.disabled = true } return }
      b.classList.add('ok'); put1(h + good + (j ? '□' : '')); await say(good); if (my !== sq) return; if (!j) return part(i, 1); dot(i, my)
    }
  }
  function dot(i, my) {
    const a = t.a[i], s = a[1] + ' ' + a[2] + ' ' + a[3]; M.querySelector('.op').remove(); M.querySelector('.rt h1').textContent = '문장 끝에 마침표를 찍어요.'; const C = [...M.querySelectorAll('.strip i')], c = C[rows([s + '.'], C.length / M.querySelectorAll('.strip .won>div').length).flat().indexOf('.')] || C[C.length - 1];
    const b = D.createElement('button'); b.className = 'dot'; b.setAttribute('aria-label', '마침표 찍기'); c.append(b); lock = 0; ask('문장 끝에 마침표를 찍어요.');
    b.onclick = async () => { if (lock) return; lock = 1; put1(s + '.'); await say(s + '.'); await wait(200); if (my === sq) trace(i) }
  }
  /* 칸에 따라 쓰기(손가락, 펜, 마우스). 맞고 틀림은 보지 않음 */
  function trace(i) {
    const a = t.a[i], s = a[1] + ' ' + a[2] + ' ' + a[3] + '.', w = innerWidth, n = w < 760 ? 5 : w < 1000 ? 7 : 8; top(t.n, nd(), 3);
    show('<div class="tr">' + Q('흐린 글씨 위에 따라 써요.') + '<div class="pad">' + cells(rows([s], n), 'big') + '<canvas aria-label="따라 쓰는 자리"></canvas></div><div class="bt"><button class="tx" data-clr>지우기</button><button class="go" data-next>이어서</button></div></div>');
    ask('흐린 글씨 위에 따라 써요.'); const p = pad(M.querySelector('canvas'), [], () => ({ c: '#1D2230', w: M.querySelector('.big i').offsetWidth * .055 })); M.querySelector('[data-clr]').onclick = () => p.clear();
    M.querySelector('[data-next]').onclick = () => { W.s[i] = 1; keep(); if (nd() === 3) end(1); else who() }
  }
  /* 그리는 판: 획은 [색, 굵기, x, y, …], 좌표는 너비 1000 기준 */
  function pad(cv, S, pen, cb) {
    const x = cv.getContext('2d'); let on = null, k = 1;
    const seg = (s, a) => { x.strokeStyle = x.fillStyle = s[0]; x.lineWidth = s[1] * k; x.lineCap = x.lineJoin = 'round'; if (s.length < 5) { x.beginPath(); x.arc(s[2] * k, s[3] * k, s[1] * k / 2, 0, 7); x.fill(); return } x.beginPath(); x.moveTo(s[a] * k, s[a + 1] * k); for (let i = a + 2; i < s.length; i += 2)x.lineTo(s[i] * k, s[i + 1] * k); x.stroke() };
    const draw = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = r.width * d; cv.height = r.height * d; k = cv.width / 1000; S.forEach(s => seg(s, 2)) };
    const at = e => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.width * 1000)] };
    cv.onpointerdown = e => { if (on || e.button) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId) } catch (z) { } const p = pen(), r = cv.getBoundingClientRect(); on = { id: e.pointerId, s: [p.c, Math.round(p.w / r.width * 1000), ...at(e)] }; S.push(on.s); seg(on.s, 2) };
    cv.onpointermove = e => { if (!on || on.id !== e.pointerId) return; const p = at(e), s = on.s, l = s.length; if (Math.hypot(p[0] - s[l - 2], p[1] - s[l - 1]) < 2) return; s.push(...p); seg(s, l - 2) };
    cv.onpointerup = cv.onpointercancel = e => { if (on && on.id === e.pointerId) { on = null; cb && cb() } };
    draw(); pad.re = () => { if (cv.isConnected) draw() }; return { draw, clear() { S.length = 0; draw(); cb && cb() }, undo() { S.pop(); draw(); cb && cb() } }
  }
  /* 물음에 답하며 쓰기: 1학년은 말 고르기, 2학년은 먼저 생각하고 쓰기 */
  const Qs = () => t.k === 'dia' ? ['오늘 날씨는 어땠나요?', '누구와 함께했나요?', '무엇을 했나요?', '마음이 어땠나요?'] : KIND[t.k].s.map(x => x[1] || t.q);
  const ex = i => t.k === 'dia' ? [WE, WHO, t.w, t.f][i] : t.s[i];
  function step(i, one) {
    const L = Qs(), n = L.length + 1; top(t.n, i, n); if (i >= L.length) return draw();
    const q = L[i], d = t.k === 'dia', sky = d && !i, v = W.s[i];
    show('<div class="st"><div class="lf">' + pic() + '</div><div class="rt">' + Q(q) + (sky ? '<div class="sky">' + WE.map((w, j) => '<button data-w="' + w + '" aria-pressed="' + (v === w) + '">' + ICO.we[j] + '<b>' + w + '</b></button>').join('') + '</div>' :
      (d ? '<div class="op">' + ex(i).map(x => '<button data-w="' + x + '" aria-pressed="' + (v === x) + '">' + x + '</button>').join('') + '<button class="own" data-own>내가 쓸래요</button></div>' : '') + '<form class="wr"' + (d ? ' hidden' : '') + '><input id="ip" maxlength="26" autocomplete="off" aria-label="' + q + '" placeholder="' + (d ? '여기에 써요' : '예: ' + KIND[t.k].s[i][2]) + '" value="' + esc(v || '') + '"><button class="go">이어서</button></form>' +
        (d ? '' : '<div class="hp"><button class="tx" data-ex>보기 펼치기</button><button class="tx" data-pa>종이에 쓸게요</button></div><div class="op sm" hidden>' + ex(i).map(x => '<button data-w="' + x + '">' + x + '</button>').join('') + '</div>')) + '</div>' + (sky ? '' : strip(line(now(i, v)))) + '</div>');
    ask(q); const my = sq, ip = $('ip'), put = x => { W.s[i] = x; keep(); one ? end() : step(i + 1) };
    if (ip) { ip.oninput = () => { put1(now(i, clean(ip.value))); fit() }; M.querySelector('.wr').onsubmit = e => { e.preventDefault(); const x = clean(ip.value); if (x) put(x); else { ip.focus(); ip.classList.remove('no'); void ip.offsetWidth; ip.classList.add('no') } } }
    M.querySelector('.rt').addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || lock) return;
      if ('own' in b.dataset) { M.querySelector('.wr').hidden = false; b.parentNode.hidden = true; ip.value = ''; ip.focus() }
      else if ('ex' in b.dataset) { M.querySelector('.op').hidden = false; b.remove(); fit() }
      else if ('pa' in b.dataset) put('');
      else if (b.dataset.w && !d) { ip.value = b.dataset.w; ip.oninput(); ip.focus() }
      else if (b.dataset.w) { lock = 1; M.querySelectorAll('.op button,.sky button').forEach(z => z.setAttribute('aria-pressed', z === b)); if (!sky) put1(now(i, b.dataset.w)); await say(b.dataset.w); await wait(250); if (my === sq) put(b.dataset.w) }
    })
  }
  const clean = s => s.replace(/\s+/g, ' ').replace(/^[ .,]+|[ .]+$/g, '');
  /* 내 그림 */
  const COL = ['#1D2230', '#D9483B', '#EE8A2E', '#F2C230', '#3F9A5B', '#3C7FD0', '#8A5BB5', '#8B5E3C', '#F3B7A6'];
  function draw(one) {
    top(t.n, Qs().length, Qs().length + 1); W.p = W.p || []; let c = COL[0], w = 10;
    show('<div class="dr">' + Q('떠오르는 모습을 그려요.') + '<div class="pad pp"><canvas aria-label="그림 그리는 자리"></canvas></div><div class="bt"><div class="cl" role="group" aria-label="색">' + COL.map((x, i) => '<button data-c="' + x + '" style="--c:' + x + '" aria-pressed="' + !i + '" aria-label="' + ['검정', '빨강', '주황', '노랑', '초록', '파랑', '보라', '갈색', '살구색'][i] + '"></button>').join('') + '<button class="wd" data-wd aria-label="굵게 그리기" aria-pressed="false"><i></i></button></div><div><button class="tx" data-un>되돌리기</button><button class="tx" data-clr>지우기</button></div><button class="go" data-next>' + (W.p.length ? '이어서' : '종이에 그릴게요') + '</button></div></div>');
    ask('떠오르는 모습을 그려요.'); const nx = M.querySelector('[data-next]'), p = pad(M.querySelector('canvas'), W.p, () => ({ c, w }), () => { nx.textContent = W.p.length ? '이어서' : '종이에 그릴게요'; keep() });
    M.querySelector('.bt').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c) { c = b.dataset.c; M.querySelectorAll('[data-c]').forEach(z => z.setAttribute('aria-pressed', z === b)) } else if ('wd' in b.dataset) { w = w > 20 ? 10 : 30; b.setAttribute('aria-pressed', w > 20) } else if ('un' in b.dataset) p.undo(); else if ('clr' in b.dataset) p.clear(); else { keep(); end(1) } }
  }
  const mine = () => { let s = '<svg viewBox="0 0 1000 562" role="img" aria-label="내가 그린 그림">'; (W.p || []).forEach(q => s += q.length < 5 ? '<circle cx="' + q[2] + '" cy="' + q[3] + '" r="' + q[1] / 2 + '" fill="' + q[0] + '"/>' : '<polyline points="' + q.slice(2).join(' ') + '" fill="none" stroke="' + q[0] + '" stroke-width="' + q[1] + '" stroke-linecap="round" stroke-linejoin="round"/>'); return s + '</svg>' };
  /* 다 쓴 글 */
  const day = () => { const d = new Date(W.d); return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + '일월화수목금토'[d.getDay()] + '요일' };
  const head = () => t.k === 'dia' ? '<p class="hd"><span>' + day() + '</span><span>날씨 ' + esc(W.s[0] || '') + '</span></p>' : '';
  const para = () => t.k === 'sen' ? text(W).map(x => x[0]) : [J(W)];
  function end(first) {
    const sen = t.k === 'sen', full = sen && nd() < 3; top(t.n, 9, 0);
    const w = innerWidth, n = w < 760 ? 10 : sen ? 16 : 20;
    show('<div class="en"><div class="pg">' + head() + '<div class="lf">' + (sen ? '<div class="pic">' + SC[t.id] + '</div>' : W.p && W.p.length ? '<div class="pic my">' + mine() + '</div>' : '<button class="pic my" data-draw>그림을 그려요</button>') + '</div>' + cells(rows(para(), n, !sen), 'fin') + '</div><div class="rt">' + Q(first ? '다 썼어요. 소리 내어 읽어 보세요.' : '내가 쓴 글이에요. 소리 내어 읽어 보세요.') + (sen ? (full ? '<button class="tx" data-more>다른 사람도 쓰기</button>' : '') : '<div class="fx"><b>고치고 싶은 문장을 눌러요</b>' + text(W).filter((x, i) => t.k !== 'dia' || i).map(x => '<button data-fix="' + x[1] + '">' + esc(x[0].replace(/□+/g, '(종이에 쓰기)')) + '</button>').join('') + (W.p && W.p.length ? '<button data-draw>그림 고치기</button>' : '') + '</div>') + '<div class="pr"><b>종이에 쓰기</b><button class="go" data-pr="1">흐린 글씨 따라 쓰기</button><button class="go" data-pr="0">빈칸에 옮겨 쓰기</button></div><div class="bt"><button class="tx" data-new>새로 쓰기</button><button class="tx" data-home>다른 그림 고르기</button></div></div></div>');
    ask(M.querySelector('h1').textContent.trim())
  }
  function paper(f) {
    const g = KIND[t.k].g, n = g === 1 ? 10 : 14, mm = g === 1 ? 16.6 : 12, sen = t.k === 'sen', R = rows(para(), n, !sen), min = g === 1 ? 7 : 11; while (R.length < min) R.push(Array(n).fill(''));
    const h = Math.max(42, Math.min(93, 236 - R.length * (mm + 1.6)));
    $('print').innerHTML = '<div class="p" style="--m:' + mm + 'mm"><div class="ph1"><b>' + (t.k === 'dia' ? day() + '<span>날씨: ' + esc(W.s[0] || '') + '</span>' : t.n) + '</b><span>이름 ____________</span></div><div class="pp1" style="height:' + h + 'mm">' + (sen ? SC[t.id].split(t.id + '-').join('pr-') : W.p && W.p.length ? mine() : '') + '</div>' + cells(f ? R : R.map(r => r.map(() => '')), f ? 'faint' : '') + (f ? '' : '<p class="rf">옮겨 쓸 글: ' + esc(para().join(' ').replace(/□+/g, '(   )')) + '</p>') + '<div class="cr"><img src="' + $('lg').src + '" alt=""><span>만든 사람: 초등교사 홍지희</span></div></div>';
    print()
  }
  /* 칸 크기: 자리의 너비와 높이에 맞춤 */
  function fit() {
    const s = M.querySelector('.strip .won,.pad .won'); if (!s) return; const b = s.parentNode, n = +s.style.getPropertyValue('--n'), r = s.children.length, st = getComputedStyle(b), big = s.classList.contains('big'), w = b.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight) - 4;
    const H = big ? Math.max(200, innerHeight - b.getBoundingClientRect().top - scrollY - 110) : Math.max(74, innerHeight * .17); s.style.setProperty('--c', Math.floor(Math.min(w / n, H / r - 10, big ? 190 : 84)) + 'px')
  }
  addEventListener('resize', () => { fit(); pad.re && pad.re() });
  /* 누르기 */
  D.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.g) { db.g = +d.g; save(); history.replaceState(null, '', '#g' + d.g); home() } else if (d.kind) { kk[db.g] = d.kind; home() } else if (d.t) open(d.t); else if ('say' in d) say(...last); else if (d.who) pick(+d.who);
    else if ('end' in d) end(1); else if ('more' in d) who(); else if (d.fix) step(+d.fix, 1); else if ('draw' in d) draw(); else if (d.pr) paper(+d.pr); else if ('home' in d) home();
    else if ('new' in d) { if (d.sure) fresh(); else { d.sure = 1; b.textContent = '쓴 글이 지워져요. 새로 쓸까요?' } }
  });
  $('bk').onclick = home; $('sn').onclick = () => { db.mute = !db.mute; save(); mute(); if (db.mute) { vq++; au.pause() } else say(...last) }; function mute() { $('sn').innerHTML = db.mute ? ICO.off : ICO.sp; $('sn').setAttribute('aria-label', db.mute ? '소리 켜기' : '소리 끄기') } mute();
  $('gd').onclick = () => $('guide').showModal(); $('gc').onclick = () => $('guide').close(); $('gr').onclick = () => { if ($('gr').dataset.s) { db.w = {}; save(); location.reload() } else { $('gr').dataset.s = 1; $('gr').textContent = '정말 모두 지울까요?' } };
  if (!/github\.io$|^localhost$|^127\./.test(location.hostname) && location.protocol !== 'file:') { $('hj-home').hidden = true; D.querySelector('.tolist').hidden = true }
  const h = location.hash.slice(1); if (/^g[12]$/.test(h)) db.g = +h[1]; if (KIND[h]) { db.g = KIND[h].g; kk[db.g] = h } home(); if (T.some(x => x.id === h)) { db.g = KIND[T.find(x => x.id === h).k].g; open(h) }
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (/^g[12]$/.test(h)) { db.g = +h[1]; home() } });
  window.WR = { rows, get W() { return W }, J };
})();
