/* 바둑 개념 돋보기 1편 — 활로와 따내기 (바둑 학습관 1마당 3·4단원) · 긴 판
   낱말·방향은 학습관과 같게: 백돌이 대상, 흑(학생)이 막아 따냄, '이웃한 빈 점'·'숨 쉬는 길'·'단수를 친다'·'마지막 활로'. */
window.EP = {
  no: 1, title: '활로와 따내기',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 1편', t: '활로와 따내기', s: '돌은 어떻게 잡힐까요?<br>바둑 학습관 1마당 3·4단원' } },

    { dur: 11, card: { k: '오늘 배울 것', t: '돌이 잡히는 까닭', itemAt: 1, gap: 2,
      items: ['<em>활로</em> — 돌이 숨 쉬는 길', '<em>단수</em> — 활로가 하나만 남았어요', '<em>따내기</em> — 활로를 모두 막으면'] } },

    /* ===== 1. 활로 ===== */
    { dur: 4, card: { k: '1. 활로', t: '돌이 숨 쉬는 길', s: '돌과 이웃한 빈 점을 찾아요.' } },

    { dur: 14, head: '돌 하나의 활로', text: '가운데에 백돌 하나를 놓았어요.',
      count: 'libs', countAt: 2,
      steps: [{ at: .6, put: ['d4', 'w'] },
        { at: 2, libs: ['d5', 'd3', 'c4', 'e4'], stagger: .7, of: 'd4' },
        { at: 5.8, text: '돌과 이웃한 빈 점이 <em>활로</em>, 숨 쉬는 길이에요.' }] },

    { dur: 8, head: '비스듬한 점은?', text: '비스듬한 점은 <em>활로가 아니에요</em>.',
      stones: [['d4', 'w']], count: { label: '활로', n: 4 },
      steps: [{ at: 0, libs: ['d5', 'd3', 'c4', 'e4'] }, { at: 1.2, xs: ['c5', 'e5', 'c3', 'e3'] }] },

    { dur: 15, head: '가장자리와 귀퉁이', text: '가장자리 돌은 활로가 <em>3개</em>예요.',
      count: 'libs', countAt: 1.6,
      steps: [{ at: .4, put: ['d1', 'w'] }, { at: 1.6, libs: ['c1', 'd2', 'e1'], stagger: .6, of: 'd1' },
        { at: 7, remove: ['d1'], unlib: ['c1', 'd2', 'e1'] },
        { at: 7.3, put: ['a1', 'w'] }, { at: 8.1, libs: ['a2', 'b1'], stagger: .6, of: 'a1' },
        { at: 7.5, text: '귀퉁이 돌은 <em>2개</em>뿐이라 숨 쉬기 힘들어요.' }] },

    { dur: 15, head: '이어진 돌', text: '선으로 붙은 같은 색 돌은 <em>한 덩어리</em>예요.',
      count: 'libs', countAt: 6,
      steps: [{ at: .3, put: ['c4', 'w'] }, { at: .8, put: ['d4', 'w'] }, { at: 1.6, ring: ['c4', 'd4'], ringColor: '#16A34A' },
        { at: 6, libs: ['c5', 'd5', 'b4', 'e4', 'c3', 'd3'], stagger: .4, of: 'c4' },
        { at: 7.3, text: '덩어리는 활로를 <em>함께</em> 써요. 모두 <em>6개</em>!' }] },

    { dur: 19, head: '자주 하는 실수', text: '돌마다 세어 더하면 활로 8개일까요?',
      stones: [['c5', 'w'], ['c4', 'w'], ['d4', 'w']],
      steps: [{ at: 1.2, libs: ['c6', 'b5', 'd5', 'b4', 'c3', 'e4', 'd3'], of: 'c4' },
        { at: 1.6, count: { label: '활로', n: 8, red: true } },
        { at: 6.5, ring: ['d5'], marks: { d5: 'x' } },
        { at: 6.5, text: '이 점을 <em>두 번</em> 셌어요!' },
        { at: 11.5, count: { label: '활로', n: 7 }, marks: {}, ring: null },
        { at: 11.5, text: '같은 빈 점은 한 번만! 활로는 <em>7개</em>예요.' }] },

    { dur: 15, head: '생각해 볼까요?', text: '가장자리 백돌 두 개, 활로는 몇 개일까요?',
      stones: [['d1', 'w'], ['e1', 'w']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6, libs: ['c1', 'd2', 'e2', 'f1'], stagger: .4, of: 'd1' },
        { at: 6, count: 'libs' },
        { at: 7.5, text: '이웃한 빈 점을 모두 모으면 <em>4개</em>예요.' }] },

    { dur: 15, head: '생각해 볼까요?', text: '백돌 덩어리의 활로는 몇 개일까요?',
      stones: [['b4', 'w'], ['c4', 'w'], ['c3', 'w'], ['c5', 'b'], ['d4', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6, ring: ['b4', 'c4', 'c3'], ringColor: '#16A34A' },
        { at: 6.3, libs: ['b5', 'a4', 'b3', 'd3', 'c2'], stagger: .4, of: 'c4' },
        { at: 6.3, count: 'libs' },
        { at: 7, text: '흑돌이 있는 점은 빼고 세면 <em>5개</em>예요.' }] },

    /* ===== 2. 단수 ===== */
    { dur: 4, card: { k: '2. 단수', t: '활로가 하나만 남으면', s: '상대 돌이 활로를 막아요.' } },

    { dur: 14, head: '활로 막기', text: '흑돌이 막은 점은 <em>활로가 아니에요</em>.',
      stones: [['d4', 'w']], count: 'libs', countAt: .3, redAtOne: true,
      steps: [{ at: 0, libs: ['d5', 'd3', 'c4', 'e4'] },
        { at: 2.2, put: ['d5', 'b'], unlib: ['d5'] },
        { at: 6.5, text: '하나씩 막을 때마다 활로가 줄어요.' },
        { at: 7.6, put: ['c4', 'b'], unlib: ['c4'] },
        { at: 10, put: ['e4', 'b'], unlib: ['e4'] }] },

    { dur: 12, head: '단수', text: '활로가 <em>하나만</em> 남으면 <em>단수</em>예요.',
      stones: [['d4', 'w'], ['d5', 'b'], ['c4', 'b'], ['e4', 'b']], count: 'libs', countAt: 0, redAtOne: true,
      steps: [{ at: 0, libs: ['d3'], of: 'd4' }, { at: .8, ring: ['d4'] }, { at: 1.4, label: ['d4', '단수!'] },
        { at: 6, text: '다음 차례에 따내질 수 있어요!' }] },

    { dur: 12, head: '귀퉁이의 단수', text: '귀퉁이 백돌은 활로가 2개예요.',
      stones: [['a1', 'w']], count: 'libs', countAt: .3, redAtOne: true,
      steps: [{ at: 0, libs: ['a2', 'b1'], of: 'a1' },
        { at: 4.2, put: ['b1', 'b'], unlib: ['b1'] },
        { at: 5, ring: ['a1'] }, { at: 5.4, label: ['a1', '단수!'] },
        { at: 5.8, text: '흑돌 <em>하나</em>로 바로 단수가 돼요!' }] },

    { dur: 14, head: '단수를 친다', text: '활로가 2개인 백돌이에요.',
      stones: [['c4', 'b'], ['d4', 'w'], ['d3', 'b']], count: 'libs', countAt: .3, redAtOne: true,
      steps: [{ at: 0, libs: ['d5', 'e4'], of: 'd4' },
        { at: 4, put: ['d5', 'b'], unlib: ['d5'] },
        { at: 4.8, ring: ['d4'] },
        { at: 5, text: '활로를 막아 단수로 만드는 것을 <em>단수를 친다</em>고 해요.' }] },

    { dur: 15, head: '자주 하는 실수', text: '흑돌 4개가 둘러쌌어요. 단수일까요?',
      stones: [['d4', 'w'], ['c5', 'b'], ['e5', 'b'], ['c3', 'b'], ['e3', 'b']],
      steps: [{ at: 1.2, label: ['d4', '단수?'] },
        { at: 6.5, label: null, libs: ['d5', 'd3', 'c4', 'e4'], stagger: .3, of: 'd4' },
        { at: 6.5, count: 'libs' },
        { at: 6.5, marks: { c5: 'x', e5: 'x', c3: 'x', e3: 'x' } },
        { at: 6.5, text: '아니에요! 비스듬한 돌은 활로를 못 막아요.' }] },

    { dur: 14, head: '생각해 볼까요?', text: '<em>단수</em>에 걸린 돌은 어느 것일까요?',
      stones: [['a4', 'w'], ['b4', 'b'], ['c4', 'w'], ['d2', 'b'], ['e2', 'w'], ['f2', 'b'], ['e1', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6, ring: ['e2'] }, { at: 6.3, libs: ['e3'], of: 'e2' }, { at: 6.6, label: ['e2', '단수!'] },
        { at: 6.3, count: { label: '활로', n: 1, red: true } },
        { at: 6.5, text: '흑돌 셋에 막혀 활로가 <em>1개</em>인 백돌이에요.' }] },

    { dur: 14, head: '생각해 볼까요?', text: '흑은 어디에 두면 단수를 칠까요?',
      stones: [['c4', 'w'], ['d4', 'w'], ['c5', 'b'], ['d5', 'b'], ['b4', 'b'], ['c3', 'b']], think: { at: 1.5, sec: 4 },
      count: 'libs', countAt: 6, redAtOne: true,
      steps: [{ at: 6, libs: ['e4', 'd3'], of: 'd4' },
        { at: 6.5, text: '둘 중 하나를 막으면 덩어리도 <em>단수</em>예요.' },
        { at: 9, put: ['d3', 'b'], unlib: ['d3'] },
        { at: 9.8, ring: ['c4', 'd4'] }] },

    /* ===== 3. 따내기 ===== */
    { dur: 4, card: { k: '3. 따내기', t: '마지막 활로를 막으면', s: '활로가 0개가 된 돌을 들어내요.' } },

    { dur: 14, head: '한 점 따내기', text: '단수인 백돌의 마지막 활로를 막으면…',
      stones: [['d4', 'w'], ['d5', 'b'], ['c4', 'b'], ['e4', 'b']],
      steps: [{ at: 0, libs: ['d3'], ring: ['d4'] }, { at: 3, put: ['d3', 'b'], unlib: ['d3'], ring: null },
        { at: 3.7, cap: ['d4'] },
        { at: 3.7, count: { label: '흑이 따낸 돌', n: 1 } },
        { at: 6.5, text: '활로가 0개! 판에서 들어내요. <em>따내기</em>예요.' }] },

    { dur: 12.5, head: '귀퉁이 따내기', text: '귀퉁이 백돌도 마지막 활로를 막으면 따내요.',
      stones: [['a1', 'w'], ['b1', 'b']],
      steps: [{ at: 0, libs: ['a2'], ring: ['a1'] }, { at: 3, put: ['a2', 'b'], unlib: ['a2'], ring: null },
        { at: 3.7, cap: ['a1'] },
        { at: 3.7, count: { label: '흑이 따낸 돌', n: 1 } },
        { at: 7.5, text: '흑돌 <em>두 개</em>로 잡았어요.' }] },

    { dur: 13.5, head: '여러 점 따내기', text: '백 덩어리의 활로가 하나 남았어요.',
      stones: [['d4', 'w'], ['e4', 'w'], ['d5', 'b'], ['e5', 'b'], ['c4', 'b'], ['f4', 'b'], ['d3', 'b']],
      count: 'libs', countAt: .3, redAtOne: true,
      steps: [{ at: 0, libs: ['e3'], of: 'd4' }, { at: .8, ring: ['d4', 'e4'] },
        { at: 4, put: ['e3', 'b'], unlib: ['e3'], ring: null },
        { at: 4.7, cap: ['d4', 'e4'] }, { at: 4.7, count: { label: '흑이 따낸 돌', n: 2 } },
        { at: 6.3, text: '마지막 활로를 막으면 <em>한꺼번에</em> 따내요.' }] },

    { dur: 16, head: '자주 하는 실수', text: '왼쪽 백돌 둘레를 막았어요. 따낼까요?',
      stones: [['c4', 'w'], ['d4', 'w'], ['c5', 'b'], ['b4', 'b'], ['c3', 'b']],
      steps: [{ at: 1.2, label: ['c4', '따냄?'] },
        { at: 7, label: null, ring: ['c4', 'd4'], ringColor: '#16A34A', marks: { c4: 'x' } },
        { at: 7, libs: ['d5', 'e4', 'd3'], stagger: .3, of: 'c4' },
        { at: 7, count: 'libs' },
        { at: 7, text: '아니에요! 이어진 덩어리라 활로가 아직 <em>3개</em>예요.' }] },

    { dur: 14.5, head: '생각해 볼까요?', text: '흑은 어디에 두면 백돌을 따낼까요?',
      stones: [['c5', 'b'], ['d5', 'b'], ['b4', 'b'], ['c4', 'w'], ['d4', 'w'], ['e4', 'b'], ['c3', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.5, libs: ['d3'], of: 'c4' }, { at: 6.5, ring: ['c4', 'd4'] },
        { at: 6.5, text: '하나 남은 활로를 막아 백돌 <em>2개</em>를 따내요.' },
        { at: 9.5, put: ['d3', 'b'], unlib: ['d3'], ring: null },
        { at: 10.2, cap: ['c4', 'd4'] }, { at: 10.2, count: { label: '흑이 따낸 돌', n: 2 } }] },

    { dur: 14, head: '생각해 볼까요?', text: '귀퉁이 백돌 두 개를 따내 볼까요?',
      stones: [['f1', 'w'], ['g1', 'w'], ['e1', 'b'], ['f2', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.5, libs: ['g2'], of: 'g1' }, { at: 6.5, ring: ['f1', 'g1'] },
        { at: 6.5, text: '활로는 한 점뿐! 막으면 <em>한꺼번에</em> 따내요.' },
        { at: 9.5, put: ['g2', 'b'], unlib: ['g2'], ring: null },
        { at: 10.2, cap: ['f1', 'g1'] }, { at: 10.2, count: { label: '흑이 따낸 돌', n: 2 } }] },

    /* ===== 정리 퀴즈 ===== */
    { dur: 15, head: '정리 퀴즈 1', text: '흑돌 4개가 막았어요. 백 덩어리는 단수일까요?',
      stones: [['d4', 'w'], ['e4', 'w'], ['c4', 'b'], ['d5', 'b'], ['e5', 'b'], ['d3', 'b']], think: { at: 1.5, sec: 4 },
      count: 'libs', countAt: 6, redAtOne: true,
      steps: [{ at: 6, libs: ['f4', 'e3'], stagger: .4, of: 'd4' }, { at: 6, ring: ['d4', 'e4'], ringColor: '#16A34A' },
        { at: 8, text: '활로가 <em>2개</em>라 아직 단수가 아니에요.' }] },

    { dur: 15, head: '정리 퀴즈 2', text: '흑 차례! 지금 따낼 수 있는 백돌은?',
      stones: [['b6', 'w'], ['a6', 'b'], ['b7', 'b'], ['c6', 'b'], ['e3', 'w'], ['e2', 'w'], ['d3', 'b'], ['f2', 'b']], think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.5, libs: ['b5'], of: 'b6' }, { at: 6.5, libs2: ['e4', 'f3', 'd2', 'e1'], of2: 'e3' },
        { at: 6.5, count: { label: '위 백돌 활로', n: 1, red: true } },
        { at: 6.5, count2: { label: '아래 백돌 활로', n: 4 } },
        { at: 7, text: '활로 1개인 위 백돌이 단수예요. 따내요!' },
        { at: 10, put: ['b5', 'b'], unlib: ['b5'] },
        { at: 10.7, cap: ['b6'], libs2: [] }, { at: 10.7, count: { label: '흑이 따낸 돌', n: 1 }, count2: null }] },

    { dur: 14, card: { k: '오늘 배운 것', t: '활로와 따내기', itemAt: 1, gap: 2,
      items: ['돌과 선으로 이웃한 빈 점이 <em>활로</em>예요.', '이어진 돌은 활로를 <em>함께</em> 써요.', '활로가 1개만 남으면 <em>단수</em>예요.', '마지막 활로를 막으면 <em>따내요</em>.'] } },

    { dur: 6, card: { k: '직접 해 봐요', t: '바둑 학습관 1마당', s: '활로 세기 · 단수 치기 · 따내기를<br>바둑판에서 연습해요.' } }
  ]
};
