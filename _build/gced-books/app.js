/* 세계시민 책 주제 쪽: 읽었어요 표시(이 기기) · 학년 묶음마다 활동지·독서 기록표 인쇄 (자료 window.RD — build.py) */
(function () {
  var D = window.RD, B = [], $ = function (id) { return document.getElementById(id) }, KEY = 'hj-gcedbooks-v1', store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) { store = {} }
  if (!store.read) store.read = {};
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  document.querySelectorAll('[data-read]').forEach(function (c) {
    c.checked = !!store.read[c.dataset.read];
    c.onchange = function () { if (c.checked) store.read[c.dataset.read] = 1; else delete store.read[c.dataset.read]; try { localStorage.setItem(KEY, JSON.stringify(store)) } catch (e) { } };
  });
  function table() {
    var L = B, n = 0;
    $('rdOut').className = '';
    $('rdOut').innerHTML = '<h2>' + esc(D.topic) + ' — ' + esc(D.band) + ' 독서 기록표</h2><p class="meta">이름: ________________ &nbsp; ' + '(모두 ' + L.length + '권)' + '</p>' +
      '<table><thead><tr><th>번호</th><th>책 제목 · 지은이 · 출판사</th><th style="width:30%">함께 이야기할 질문</th><th style="width:12%">읽은 날</th><th style="width:24%">내 생각 한 줄</th></tr></thead><tbody>' +
      L.map(function (b) {
        return '<tr><td class="c">' + (++n) + '</td><td><b>' + esc(b.title) + '</b><br>' + esc(b.author) + ' · ' + esc(b.publisher) + ' (' + b.year + ')</td><td class="o">' + esc(b.ask) + '</td><td></td><td></td></tr>';
      }).join('') + '</tbody></table><p class="src">국내 초판이 2015년 이후인 책만 골랐고, 책 정보와 추천 근거는 ' + esc(D.asof) + ' 기준 검색으로 확인했어요. · 만든 사람: 초등교사 홍지희</p>';
    window.print();
  }

  /* 활동지(학년 묶음마다 1종, A4 두 쪽 — 앞뒤 인쇄, 이 묶음의 어떤 책에도 씀) */
  function ln(n) { var h = ''; for (var i = 0; i < n; i++) h += '<div class="wl"></div>'; return h }
  function q(no, t, body, tip) { return '<section class="wq"><h3><b class="wno">' + no + '</b><span class="wqt">' + t + '</span></h3>' + (tip ? '<p class="wtip">' + tip + '</p>' : '') + body + '</section>' }
  function tb(head, rows, cls) {
    return '<table class="wtb' + (cls ? ' ' + cls : '') + '">' + (head ? '<tr>' + head.map(function (h) { return '<th>' + h + '</th>' }).join('') + '</tr>' : '') +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 && r.th ? '<th>' + c + '</th>' : '<td>' + c + '</td>' }).join('') + '</tr>' }).join('') + '</table>';
  }
  function rowsTh(labels, n) { return labels.map(function (l) { var r = [l]; for (var i = 1; i < n; i++) r.push(''); r.th = 1; return r }) }
  function sheet() {
    var k = D.bandKey, T = esc(D.topic.replace(/^\d+\.\s*/, ''));
    var who = (k === 'low' ? '' : '<span>____학년 ____반 ____번</span>') + '<span>이름 ________________</span>';
    var head = '<header class="wh"><div class="wt"><b>책으로 만나는 세계시민</b><small>' + esc(D.band) + '</small></div>' +
      '<p class="wtp">주제 ' + esc(D.topic) + '</p><p class="wn">' + who + '<span>____월 ____일</span></p></header>' +
      '<div class="wpick"><b>내가 읽은 책에 ○ 하세요.</b><div>' + B.map(function (b) { return '<span>' + esc(b.title) + '</span>' }).join('') + '<span>다른 책 ______________</span></div></div>';
    var p2 = '<div class="wpb"></div><p class="wn2">' + esc(D.topic) + ' · ' + esc(D.band) + ' &nbsp; 이름 ________________</p>';
    var body;
    if (k === 'low') body = head +
      q(1, '내가 읽은 책의 제목을 써요.', ln(1)) +
      q(2, '가장 기억에 남는 장면을 그려요.', '<div class="wb draw"></div><p class="wf">이 장면은</p>' + ln(2)) +
      p2 +
      q(3, '주인공의 마음은 어땠을까요?', '<p class="wch"><span>😊 기뻐요</span><span>😢 슬퍼요</span><span>😠 화나요</span><span>😲 놀라요</span><span>😟 걱정돼요</span></p><p class="wf">왜냐하면</p>' + ln(2), '알맞은 마음에 ○ 하고, 까닭을 써요.') +
      q(4, '내가 주인공이라면 어떻게 했을까요?', ln(3)) +
      q(5, '세계시민 약속', '<p class="wf">나는</p>' + ln(2) + '<p class="wf right">할게요.</p><p class="wf star">이 책에 별을 칠해 주세요. <span>☆ ☆ ☆ ☆ ☆</span></p>');
    else if (k === 'mid') body = head +
      q(1, '책 정보', '<div class="w2"><p class="wf">제목</p><p class="wf">지은이</p></div>') +
      q(2, '줄거리를 세 칸으로 정리해요.', '<div class="w3"><div><b>처음</b></div><div><b>가운데</b></div><div><b>끝</b></div></div>') +
      q(3, '이 책은 이번 주제(' + T + ')와 어떻게 이어질까요?', ln(4)) +
      p2 +
      q(4, '읽고 나서 궁금한 점을 질문으로 만들어요.', '<p class="wf">질문 ①</p>' + ln(2) + '<p class="wf">질문 ②</p>' + ln(2), '질문 시작말: 왜 … ? · 만약 … 라면? · 어떻게 하면 … ?') +
      q(5, '친구의 생각을 들어요.', tb(['친구 이름', '친구 생각', '나와 같은 점 · 다른 점'], [['', '', ''], ['', '', ''], ['', '', '']], 'friend')) +
      q(6, '나의 실천 다짐', '<p class="wf">나는 이번 주에</p>' + ln(1) + '<p class="wf right">을(를) 실천할게요.</p>' + tb(['월', '화', '수', '목', '금'], [['', '', '', '', '']], 'week'), '실천한 날에 ○ 하세요.');
    else body = head +
      q(1, '책 정보', '<div class="w2"><p class="wf">제목</p><p class="wf">지은이</p><p class="wf">출판사</p><p class="wf">갈래</p></div>') +
      q(2, '책 속 문제를 살펴봐요.', tb(null, rowsTh(['어떤 문제가<br>있나요?', '왜 생겼을까요?<br><small>원인</small>', '누구에게 어떤<br>영향을 주나요?'], 2), 'side')) +
      q(3, '서로 다른 처지에서 생각해요.', tb(['', '인물 ① __________', '인물 ② __________'], rowsTh(['처지', '생각 · 마음', '바라는 것'], 3), 'side two')) +
      p2 +
      q(4, '세계시민의 세 눈으로 이번 주제(' + T + ')를 봐요.', tb(null, rowsTh(['🧠 알게 된 것<br><small>인지</small>', '💗 느낀 것<br><small>사회정서</small>', '✋ 할 수 있는 행동<br><small>행동</small>'], 2), 'side big')) +
      q(5, '나의 실천 계획', tb(['무엇을', '언제', '누구와', '어떻게'], [['', '', '', '']], 'plan') + '<p class="wf">실천해 보니</p>' + ln(2)) +
      q(6, '친구에게 이 책을 추천하는 한 줄', ln(2));
    $('rdOut').className = 'ws ws-' + k;
    $('rdOut').innerHTML = body + '<p class="wsrc">이 활동지는 이 주제·학년 묶음의 어떤 책에도 쓸 수 있어요(앞뒤 인쇄). · 도서활용세계시민교육 · 만든 사람: 초등교사 홍지희</p>';
    window.print();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-p]'); if (!b) return; var x = D.bands[b.dataset.k];
    D.bandKey = b.dataset.k; D.band = x.name; B = x.books; if (b.dataset.p === 'sheet') sheet(); else table();
  });
  /* 학년 묶음 주소(low|mid|high.html)로 열면 그 묶음으로 */
  var o = document.body.dataset.o; if (o && !location.hash) { var s = $(o); if (s) window.scrollTo({ top: s.getBoundingClientRect().top + scrollY - 70, behavior: 'instant' }) }
})();
