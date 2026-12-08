/* 바둑 개념 돋보기 3편 — 잇기·끊기·호구 (바둑 학습관 2마당 3·4단원) · 긴 판
   국면은 학습관 m2.js 설명·보기 국면을 바탕으로 씀. 낱말: 잇기·한 덩어리·이어지는 점·끊기·끊는 점·호구.
   흑(학생)이 잇고 끊고 지키는 쪽, 백이 상대. */
window.EP = {
  no: 3, title: '잇기·끊기·호구',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 3편', t: '잇기·끊기·호구', s: '내 돌은 튼튼하게, 상대 돌은 약하게!<br>바둑 학습관 2마당 3·4단원' } },

    { dur: 10, card: { k: '오늘 배울 것', t: '잇기·끊기·호구', itemAt: 1, gap: 2.5,
      items: ['떨어진 내 돌을 <em>잇기</em>', '상대 돌을 <em>끊기</em>, 내 <em>끊는 점</em> 지키기', '<em>호구</em> 모양과 호구로 지키기'] } },

    /* ===== 1. 잇기 ===== */
    { dur: 4, card: { k: '1. 잇기', t: '떨어진 돌을 한 덩어리로' } },

    { dur: 18, head: '잇기', text: '떨어진 왼쪽 흑돌의 활로는 4개예요.',
      stones: [['d5', 'w'], ['c4', 'b'], ['e4', 'b']], count: 'libs', countAt: .8, countLabel: '흑돌의 활로',
      steps: [{ at: .8, libs: ['c5', 'b4', 'c3', 'd4'], of: 'c4', stagger: .4 },
        { at: 6.4, put: ['d4', 'b'], unlib: ['d4'] }, { at: 7, ring: ['c4', 'd4', 'e4'], ringColor: '#16A34A' },
        { at: 7.2, libs: ['c5', 'b4', 'c3', 'd3', 'e3', 'f4', 'e5'], of: 'd4', stagger: .25 },
        { at: 7.2, text: '사이에 이으면 <em>한 덩어리</em>, 활로가 7개로 늘어요. 이것이 <em>잇기</em>예요.' }] },

    { dur: 17, head: '가장자리에서 잇기', text: '가장자리에 흑돌 두 개가 떨어져 있어요.',
      stones: [['b1', 'b'], ['d1', 'b']], count: 'libs', countAt: 1, countLabel: '흑돌의 활로',
      steps: [{ at: 1, libs: ['a1', 'c1', 'b2'], of: 'b1', stagger: .4 },
        { at: 6.4, put: ['c1', 'b'], unlib: ['c1'] }, { at: 7, ring: ['b1', 'c1', 'd1'], ringColor: '#16A34A' },
        { at: 7.2, libs: ['a1', 'b2', 'c2', 'd2', 'e1'], of: 'c1', stagger: .3 },
        { at: 7.2, text: '사이에 이으면 활로가 3개에서 <em>5개</em>로 늘어 <em>튼튼해져요</em>.' }] },

    { dur: 19.5, head: '자주 하는 실수', text: '흑이 이으려고 위에 놓았어요.',
      stones: [['c4', 'b'], ['e4', 'b']],
      steps: [{ at: .8, put: ['d5', 'b'] },
        { at: 6.4, marks: { d5: 'x' } },
        { at: 6.4, text: '비스듬히 닿으면 이어진 게 <em>아니에요</em>.' },
        { at: 12, remove: ['d5'], marks: { d4: 'ok' } },
        { at: 12.4, put: ['d4', 'b'], unmark: ['d4'] }, { at: 13, ring: ['c4', 'd4', 'e4'], ringColor: '#16A34A' },
        { at: 13.2, text: '두 돌에 <em>모두 붙은 점</em>에 이어요.' }] },

    { dur: 16, head: '생각해 볼까요?', text: '두 흑돌을 이으려면 흑은 어디에 놓아야 할까요?',
      stones: [['b5', 'b'], ['c4', 'b'], ['c5', 'w']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.4, marks: { b4: 'ok' } },
        { at: 7.2, put: ['b4', 'b'], unmark: ['b4'] }, { at: 7.8, ring: ['b5', 'b4', 'c4'], ringColor: '#16A34A' },
        { at: 8.2, text: '백이 한쪽을 막았으니 남은 <em>한 점</em>에 이어요.' }] },

    { dur: 17, head: '생각해 볼까요?', text: '귀의 흑돌 두 개, 이어지는 점은 몇 곳일까요?',
      stones: [['a2', 'b'], ['b1', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.4, marks: { a1: 'ok', b2: 'ok' }, stagger: .5 },
        { at: 6.4, count: { label: '이어지는 점', n: 2, unit: '곳' } },
        { at: 9, text: '<em>두 곳</em>이에요. 비스듬한 돌은 이어지는 점이 둘!' }] },

    /* ===== 2. 끊기 ===== */
    { dur: 4, card: { k: '2. 끊기', t: '상대 돌을 따로따로' } },

    { dur: 14.5, head: '이어지는 점', text: '비스듬한 백돌 두 개, 한쪽은 흑이 막았어요.',
      stones: [['d5', 'w'], ['c4', 'w'], ['c5', 'b']],
      steps: [{ at: 1, ring: ['c4', 'd5'] }, { at: 4, marks: { d4: 'ok' } },
        { at: 7.75, text: '남은 빈 점이 백의 <em>이어지는 점</em>이에요.' }] },

    { dur: 19.5, head: '끊기', text: '흑이 먼저 그 점에 놓아요.',
      stones: [['d5', 'w'], ['c4', 'w'], ['c5', 'b']],
      steps: [{ at: .2, marks: { d4: 'ok' } }, { at: 1.2, put: ['d4', 'b'], unmark: ['d4'] },
        { at: 5.4, text: '사이에 놓아 못 잇게 하는 것이 <em>끊기</em>예요.' },
        { at: 12.4, libs: ['b4', 'c3'], of: 'c4', libs2: ['d6', 'e5'], of2: 'd5', stagger: .3 },
        { at: 12.4, count: { label: '아래 백돌 활로', n: 2 } }, { at: 12.4, count2: { label: '위 백돌 활로', n: 2 } },
        { at: 12.8, text: '끊어진 백돌은 활로가 적어 <em>약해져요</em>.' }] },

    { dur: 15.5, head: '끊는 점', text: '흑돌 사이에 백이 놓으면 끊어지는 점이 있어요.',
      stones: [['c5', 'w'], ['c4', 'b'], ['e4', 'b'], ['d3', 'w']],
      steps: [{ at: 1.2, marks: { d4: 'x' } }, { at: 1.6, label: ['d4', '끊는 점'] },
        { at: 8, text: '여기가 <em>끊는 점</em>이에요. 먼저 지켜야 해요.' }] },

    { dur: 14, head: '먼저 이어 두기', text: '흑이 끊는 점에 먼저 놓아요.',
      stones: [['c5', 'w'], ['c4', 'b'], ['e4', 'b'], ['d3', 'w']], count: 'libs', countAt: 2.2, countLabel: '덩어리의 활로',
      steps: [{ at: .2, marks: { d4: 'x' } }, { at: 1, put: ['d4', 'b'], unmark: ['d4'] },
        { at: 1.6, ring: ['c4', 'd4', 'e4'], ringColor: '#16A34A' },
        { at: 2.2, libs: ['b4', 'c3', 'd5', 'e5', 'f4', 'e3'], of: 'd4', stagger: .25 },
        { at: 5.6, text: '끊는 점을 <em>먼저 이어 두면</em> 끊기지 않아 안전해요.' }] },

    { dur: 19, head: '자주 하는 실수', text: '백돌 옆에 붙였어요. 끊었을까요?',
      stones: [['d5', 'w'], ['c4', 'w'], ['c5', 'b']],
      steps: [{ at: .8, put: ['b4', 'b'] },
        { at: 6.2, marks: { b4: 'x' } },
        { at: 6.2, text: '한 돌에만 붙으면 <em>끊어지지 않아요</em>.' },
        { at: 12, remove: ['b4'], marks: { d4: 'ok' } },
        { at: 12.4, put: ['d4', 'b'], unmark: ['d4'] },
        { at: 13.2, text: '<em>이어지는 점</em>에 놓아야 끊어요.' }] },

    { dur: 14, head: '생각해 볼까요?', text: '흑은 어디에 놓아야 백돌을 끊을까요?',
      stones: [['e3', 'w'], ['f4', 'w'], ['e4', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: .8, ring: ['e3', 'f4'] }, { at: 6.2, marks: { f3: 'ok' } },
        { at: 6.8, put: ['f3', 'b'], unmark: ['f3'], ring: null },
        { at: 7.6, text: '<em>이어지는 점</em>에 놓아 끊었어요.' }] },

    { dur: 16, head: '생각해 볼까요?', text: '백이 놓으면 두 흑돌이 끊어지는 점은 어디일까요?',
      stones: [['d5', 'b'], ['e4', 'b'], ['e5', 'w']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.4, marks: { d4: 'x' } }, { at: 6.4, label: ['d4', '끊는 점'] },
        { at: 8.4, text: '여기가 <em>끊는 점</em>, 먼저 이어 두면 안전해요.' },
        { at: 12.4, put: ['d4', 'b'], unmark: ['d4'], label: null }, { at: 13, ring: ['d5', 'd4', 'e4'], ringColor: '#16A34A' }] },

    /* ===== 3. 호구 ===== */
    { dur: 4, card: { k: '3. 호구', t: '호랑이 입 모양' } },

    { dur: 16.5, head: '호구', text: '흑돌 세 개가 빈 점 하나를 세 방향에서 둘러쌌어요.',
      stones: [['c5', 'b'], ['b4', 'b'], ['d4', 'b']],
      steps: [{ at: 1.2, marks: { c4: 'star' } }, { at: 8.8, label: ['c4', '호구'] },
        { at: 8.8, text: '<em>호구</em>예요. 호랑이 입처럼 생겼다는 뜻이에요.' }] },

    { dur: 19.5, head: '호구에 들어오면', text: '백이 호구 안에 놓으면…',
      stones: [['c5', 'b'], ['b4', 'b'], ['d4', 'b']],
      steps: [{ at: .8, put: ['c4', 'w'] }, { at: 1.6, libs2: ['c3'], of2: 'c4' },
        { at: 1.6, count2: { label: '백돌 활로', n: 1 } },
        { at: 4.8, text: '활로가 하나뿐, 곧바로 <em>단수</em>예요.' },
        { at: 10.4, put: ['c3', 'b'], unlib: ['c3'] }, { at: 11.1, cap: ['c4'] }, { at: 11.1, count2: null },
        { at: 11.2, text: '흑이 바로 따내요! 호구 안은 <em>들어오기 어려워요</em>.' }] },

    { dur: 15.5, head: '호구로 지키기', text: '한 칸 떨어진 흑돌, 가운데가 <em>끊는 점</em>이에요.',
      stones: [['b4', 'b'], ['d4', 'b']],
      steps: [{ at: .6, marks: { c4: 'x' } },
        { at: 7.4, put: ['c3', 'b'] }, { at: 8, marks: { c4: 'star' } },
        { at: 8.2, text: '아래에 놓아 가운데를 <em>호구</em>로 만들었어요.' }] },

    { dur: 14, head: '끊으러 오면?', text: '백이 가운데로 끊으러 들어오면…',
      stones: [['b4', 'b'], ['d4', 'b'], ['c3', 'b']],
      steps: [{ at: .8, put: ['c4', 'w'] }, { at: 1.6, libs2: ['c5'], of2: 'c4' },
        { at: 1.6, count2: { label: '백돌 활로', n: 1 } },
        { at: 5.8, text: '곧바로 <em>단수</em>예요. 흑이 따내면 끊기지 않아요!' },
        { at: 7.4, put: ['c5', 'b'], unlib: ['c5'] }, { at: 8.1, cap: ['c4'] }, { at: 8.1, count2: null }] },

    { dur: 17.5, head: '자주 하는 실수', text: '호구 안은 백이 <em>놓을 수 없는</em> 곳일까요?',
      stones: [['c5', 'b'], ['b4', 'b'], ['d4', 'b']],
      steps: [{ at: .8, label: ['c4', '못 놓는 곳?'], marks: { c4: 'star' } },
        { at: 7.2, label: null, put: ['c4', 'w'], unmark: ['c4'] }, { at: 7.8, libs2: ['c3'], of2: 'c4' },
        { at: 8, text: '아니에요, <em>놓을 수는 있어요</em>. 다만 곧바로 단수가 돼요.' }] },

    { dur: 16.5, head: '생각해 볼까요?', text: '흑의 <em>호구 자리</em>는 어디일까요?',
      stones: [['e4', 'b'], ['d3', 'b'], ['f3', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 5.6, marks: { e3: 'star' } },
        { at: 6.4, put: ['e3', 'w'], unmark: ['e3'] }, { at: 7, libs2: ['e2'], of2: 'e3' },
        { at: 7.2, text: '세 흑돌이 둘러싼 점이에요. 들어온 백돌은 바로 <em>단수</em>!' }] },

    { dur: 18.5, head: '생각해 볼까요?', text: '흑돌 하나로 가운데를 <em>호구</em>로 만들려면 어디에 놓을까요?',
      stones: [['d5', 'b'], ['d3', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: .6, marks: { d4: 'x' } },
        { at: 6.4, marks: { d4: 'x', c4: 'ok', e4: 'ok' } },
        { at: 9.6, text: '양옆 <em>두 곳</em> 다 호구가 돼요. 오른쪽에 놓아 볼게요.' },
        { at: 13, put: ['e4', 'b'], marks: { d4: 'star' } }] },

    /* ===== 정리 퀴즈 ===== */
    { dur: 16, head: '정리 퀴즈', text: '흑은 어디에 놓아야 두 백돌을 끊을까요?',
      stones: [['b3', 'w'], ['c2', 'w'], ['b2', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.2, marks: { c3: 'ok' } },
        { at: 7, put: ['c3', 'b'], unmark: ['c3'] },
        { at: 7.6, libs: ['b4', 'a3'], of: 'b3', libs2: ['c1', 'd2'], of2: 'c2' },
        { at: 7.6, count: { label: '위 백돌 활로', n: 2 } }, { at: 7.6, count2: { label: '아래 백돌 활로', n: 2 } },
        { at: 7.8, text: '이어지는 점을 막아 끊었어요. 활로는 <em>2개씩</em>!' }] },

    { dur: 18, head: '정리 퀴즈', text: '흑돌이 끊기지 않게 지키는 곳을 모두 찾아볼까요?',
      stones: [['e4', 'b'], ['e2', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.2, marks: { e3: 'ok', d3: 'ok', f3: 'ok' }, stagger: .5 },
        { at: 6.2, count: { label: '지키는 곳', n: 3, unit: '곳' } },
        { at: 8.4, text: '가운데에 바로 <em>잇거나</em>, 양옆에 놓아 <em>호구</em>로 만들어도 돼요.' }] },

    { dur: 15.5, head: '정리 퀴즈', text: '가운데에 이으면 세 흑돌의 활로는 몇 개일까요?',
      stones: [['b2', 'b'], ['d2', 'b']], think: { at: 1.5, sec: 4 }, count: 'libs', countAt: 6.6, countLabel: '덩어리의 활로',
      steps: [{ at: 6, put: ['c2', 'b'] }, { at: 6.4, ring: ['b2', 'c2', 'd2'], ringColor: '#16A34A' },
        { at: 6.6, libs: ['a2', 'b1', 'b3', 'c1', 'c3', 'd1', 'd3', 'e2'], of: 'c2', stagger: .25 },
        { at: 8.2, text: '<em>8개</em>예요. 이으면 활로가 늘어 튼튼해요.' }] },

    { dur: 13, card: { k: '오늘 배운 것', t: '잇기·끊기·호구', itemAt: 1, gap: 2.5,
      items: ['내 돌을 이으면 <em>한 덩어리</em>, 활로가 늘어 튼튼해요.', '상대 돌의 <em>이어지는 점</em>에 놓아 끊어요.', '내 <em>끊는 점</em>은 상대가 끊기 전에 먼저 지켜요.', '<em>호구</em>에 들어온 돌은 곧바로 단수, 따낼 수 있어요.'] } },

    { dur: 6, card: { k: '직접 해 봐요', t: '바둑 학습관 2마당', s: '잇기 · 끊기 · 끊는 점 지키기 · 호구로 지키기를<br>바둑판에서 연습해요.' } }
  ]
};
