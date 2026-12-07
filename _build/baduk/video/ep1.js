/* 바둑 개념 돋보기 1편 — 활로와 따내기 (바둑 학습관 1마당 3·4단원)
   낱말·방향은 학습관과 같게: 백돌이 대상, 흑(학생)이 막아 따냄, '이웃한 빈 점'·'숨 쉬는 길'. */
window.EP = {
  no: 1, title: '활로와 따내기',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 1편', t: '활로와 따내기', s: '돌은 어떻게 잡힐까요?<br>바둑 학습관 1마당 3·4단원' } },

    { dur: 5, head: '돌 하나', text: '바둑판 가운데에 백돌 하나를 놓았어요.',
      steps: [{ at: .6, put: ['d4', 'w'] }] },

    { dur: 9, head: '활로', text: '돌과 줄로 이웃한 <em>빈 점</em>을 찾아봐요.',
      stones: [['d4', 'w']], count: 'libs', countAt: 1,
      steps: [{ at: 1.2, libs: ['d5', 'd3', 'c4', 'e4'], stagger: .7 },
        { at: 4.6, text: '이 점들이 돌이 숨 쉬는 길, <em>활로</em>예요. 가운데 돌은 활로가 <em>4개</em>예요.' }] },

    { dur: 7, head: '비스듬한 점은?', text: '비스듬한 점은 돌과 줄로 이어지지 않아요.',
      stones: [['d4', 'w']], count: { label: '활로', n: 4 },
      steps: [{ at: 0, libs: ['d5', 'd3', 'c4', 'e4'] }, { at: 1.2, xs: ['c5', 'e5', 'c3', 'e3'] },
        { at: 3.6, text: '그래서 비스듬한 점은 <em>활로가 아니에요</em>.' }] },

    { dur: 7, head: '가장자리', text: '가장자리에 있는 돌은 바깥쪽에 선이 없어요.',
      count: 'libs', countAt: 1,
      steps: [{ at: .4, put: ['d1', 'w'] }, { at: 1.6, libs: ['c1', 'd2', 'e1'], stagger: .6 },
        { at: 3.8, text: '그래서 활로가 <em>3개</em>예요.' }] },

    { dur: 7, head: '귀퉁이', text: '귀퉁이에 있는 돌은 어떨까요?',
      count: 'libs', countAt: 1,
      steps: [{ at: .4, put: ['a1', 'w'] }, { at: 1.6, libs: ['a2', 'b1'], stagger: .6 },
        { at: 3.6, text: '활로가 <em>2개</em>뿐이에요. 활로가 적을수록 숨 쉬기 힘들어요.' }] },

    { dur: 8, head: '활로 막기', text: '돌 옆에 <em>상대 돌</em>이 놓이면 그 점은 빈 점이 아니에요.',
      stones: [['d4', 'w']], count: 'libs', countAt: .3,
      steps: [{ at: 0, libs: ['d5', 'd3', 'c4', 'e4'] },
        { at: 2.4, put: ['d5', 'b'], unlib: ['d5'] },
        { at: 3.6, text: '흑돌이 막은 만큼 백돌의 <em>활로가 하나 줄어요</em>.' }] },

    { dur: 6, head: '하나씩 막아요', text: '흑돌이 하나씩 놓일 때마다 활로가 줄어들어요.',
      stones: [['d4', 'w'], ['d5', 'b']], count: 'libs', countAt: 0, redAtOne: true,
      steps: [{ at: 0, libs: ['d3', 'c4', 'e4'] },
        { at: 1.4, put: ['c4', 'b'], unlib: ['c4'] },
        { at: 3.4, put: ['e4', 'b'], unlib: ['e4'] }] },

    { dur: 8, head: '단수', text: '활로가 <em>하나만</em> 남았어요.',
      stones: [['d4', 'w'], ['d5', 'b'], ['c4', 'b'], ['e4', 'b']], count: 'libs', countAt: 0, redAtOne: true,
      steps: [{ at: 0, libs: ['d3'] }, { at: .8, ring: ['d4'] }, { at: 1.4, label: ['d4', '단수!'] },
        { at: 3.2, text: '이렇게 활로가 1개만 남은 상태를 <em>단수</em>라고 해요. 곧 잡힐 수 있어요!' }] },

    { dur: 9, head: '따내기', text: '마지막 활로까지 막으면…',
      stones: [['d4', 'w'], ['d5', 'b'], ['c4', 'b'], ['e4', 'b']],
      steps: [{ at: 0, libs: ['d3'], ring: ['d4'] }, { at: 1.6, put: ['d3', 'b'], unlib: ['d3'], ring: null },
        { at: 2.6, cap: ['d4'] },
        { at: 2.6, count: { label: '흑이 따낸 돌', n: 1 } },
        { at: 4, text: '활로가 0개가 된 돌은 판에서 들어내요. 이것을 <em>따내기</em>라고 해요.' }] },

    { dur: 9, head: '이어진 돌', text: '줄로 이어진 돌은 한 덩어리예요.',
      count: 'libs', countAt: 2.2,
      steps: [{ at: .3, put: ['d4', 'w'] }, { at: .8, put: ['e4', 'w'] },
        { at: 2.2, libs: ['d5', 'e5', 'f4', 'e3', 'd3', 'c4'], stagger: .45 },
        { at: 5.4, text: '이어진 돌은 활로를 <em>함께</em> 써요. 두 돌의 활로는 <em>6개</em>예요.' }] },

    { dur: 10, head: '여러 점 따내기', text: '덩어리의 활로가 하나만 남았어요.',
      stones: [['d4', 'w'], ['e4', 'w'], ['d5', 'b'], ['e5', 'b'], ['c4', 'b'], ['f4', 'b'], ['d3', 'b']],
      count: 'libs', countAt: .3, redAtOne: true,
      steps: [{ at: 0, libs: ['e3'] }, { at: .8, ring: ['d4', 'e4'] },
        { at: 3, put: ['e3', 'b'], unlib: ['e3'], ring: null },
        { at: 4, cap: ['d4', 'e4'] }, { at: 4, count: { label: '흑이 따낸 돌', n: 2 } },
        { at: 5, text: '덩어리의 활로를 모두 막으면 <em>여러 돌을 한꺼번에</em> 따내요.' }] },

    { dur: 11, card: { k: '오늘 배운 것', t: '활로와 따내기', itemAt: 1, gap: 2,
      items: ['돌과 줄로 이웃한 빈 점이 <em>활로</em>예요.', '활로가 1개만 남으면 <em>단수</em>예요.', '활로가 0개가 되면 <em>따내요</em>.'] } },

    { dur: 5, card: { k: '직접 해 봐요', t: '바둑 학습관 1마당', s: '활로 세기 · 단수 치기 · 따내기를<br>바둑판에서 연습해요.' } }
  ]
};
