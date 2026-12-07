/* 바둑 개념 돋보기 7편 — 집 짓기·계가·덤·예절 (바둑 학습관 6마당)
   덤 6.5집은 학습관 m6.js와 같게 '보통(대회마다 다를 수 있어요)'. 9줄 판 집 수는 판에서 센 값. */
window.EP = {
  no: 7, title: '집 세기와 덤',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 7편', t: '집 세기와 덤', s: '대국은 어떻게 이기고 질까요?<br>바둑 학습관 6마당' } },

    { dur: 15, head: '귀가 집 짓기 쉬워요', text: '똑같이 4집을 짓는 데 돌이 몇 개 들까요?', n: 9,
      steps: [{ at: 1.0, put: ['a3', 'b'] }, { at: 1.2, put: ['b3', 'b'] }, { at: 1.5, put: ['c2', 'b'] }, { at: 1.8, put: ['c1', 'b'] },
        { at: 2.2, addMarks: { a1: 'sqb', a2: 'sqb', b1: 'sqb', b2: 'sqb' } }, { at: 2.2, count: { label: '귀에 쓴 돌', n: 4, unit: '개' } },
        { at: 4.4, put: ['c9', 'b'] }, { at: 4.7, put: ['c8', 'b'] }, { at: 4.9, put: ['d7', 'b'] }, { at: 5.2, put: ['e7', 'b'] }, { at: 5.4, put: ['f8', 'b'] }, { at: 5.7, put: ['f9', 'b'] },
        { at: 6.2, addMarks: { d9: 'sqb', e9: 'sqb', d8: 'sqb', e8: 'sqb' } }, { at: 6.2, count: { label: '변에 쓴 돌', n: 6, unit: '개' } },
        { at: 8.2, put: ['e6', 'b'] }, { at: 8.4, put: ['f6', 'b'] }, { at: 8.6, put: ['g5', 'b'] }, { at: 8.9, put: ['g4', 'b'] }, { at: 9.1, put: ['f3', 'b'] }, { at: 9.3, put: ['e3', 'b'] }, { at: 9.5, put: ['d4', 'b'] }, { at: 9.7, put: ['d5', 'b'] },
        { at: 10.2, addMarks: { e5: 'sqb', f5: 'sqb', e4: 'sqb', f4: 'sqb' } }, { at: 10.2, count: { label: '중앙에 쓴 돌', n: 8, unit: '개' } },
        { at: 10.8, text: '판 가장자리가 울타리가 되어 주니까 <em>귀 → 변 → 중앙</em> 차례로 두면 좋아요.' }] },

    { dur: 10, head: '공배', text: '흑돌과 백돌 사이에 빈 점이 남았어요.',
      stones: [['b1', 'b'], ['b2', 'b'], ['b3', 'b'], ['b4', 'b'], ['b5', 'b'], ['b6', 'b'], ['b7', 'b'], ['d1', 'w'], ['d2', 'w'], ['d3', 'w'], ['d4', 'w'], ['d5', 'w'], ['d6', 'w'], ['d7', 'w']],
      steps: [{ at: 1.4, marks: { c7: 'tri', c6: 'tri', c5: 'tri', c4: 'tri', c3: 'tri', c2: 'tri', c1: 'tri' }, stagger: .12 },
        { at: 2.6, text: '양쪽 돌에 모두 닿은 빈 점은 <em>공배</em>예요. <em>누구의 집도 아니어서</em> 셀 때 빼요.' }] },

    { dur: 13, head: '집 세기', text: '대국이 끝났어요. 서로의 집을 세어 봐요.', n: 9,
      stones: [['e1', 'b'], ['e2', 'b'], ['e3', 'b'], ['e4', 'b'], ['e5', 'b'], ['e6', 'b'], ['e7', 'b'], ['e8', 'b'], ['e9', 'b'], ['f1', 'w'], ['f2', 'w'], ['f3', 'w'], ['f4', 'w'], ['f5', 'w'], ['f6', 'w'], ['f7', 'w'], ['f8', 'w'], ['f9', 'w']],
      steps: [{ at: 1.2, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', g9: 'sqw', h9: 'sqw', j9: 'sqw', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', g8: 'sqw', h8: 'sqw', j8: 'sqw', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', g7: 'sqw', h7: 'sqw', j7: 'sqw', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', g6: 'sqw', h6: 'sqw', j6: 'sqw', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', g5: 'sqw', h5: 'sqw', j5: 'sqw', a4: 'sqb', b4: 'sqb', c4: 'sqb', d4: 'sqb', g4: 'sqw', h4: 'sqw', j4: 'sqw', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', g3: 'sqw', h3: 'sqw', j3: 'sqw', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', g2: 'sqw', h2: 'sqw', j2: 'sqw', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: .03 },
        { at: 1.2, count: { label: '흑', n: 36, unit: '집' } }, { at: 3, count2: { label: '백', n: 27, unit: '집' } },
        { at: 3.6, text: '둘러싼 빈 점을 세고, 따낸 돌이 있으면 <em>따낸 돌 수도 더해요</em>.' }] },

    { dur: 14, head: '덤', text: '흑이 먼저 둬서 조금 유리해요.', n: 9,
      stones: [['e1', 'b'], ['e2', 'b'], ['e3', 'b'], ['e4', 'b'], ['e5', 'b'], ['e6', 'b'], ['e7', 'b'], ['e8', 'b'], ['e9', 'b'], ['f1', 'w'], ['f2', 'w'], ['f3', 'w'], ['f4', 'w'], ['f5', 'w'], ['f6', 'w'], ['f7', 'w'], ['f8', 'w'], ['f9', 'w']], count: { label: '흑', n: 36, unit: '집' }, count2: { label: '백', n: 27, unit: '집' }, countAt: 0, count2At: 0,
      steps: [{ at: 0, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', g9: 'sqw', h9: 'sqw', j9: 'sqw', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', g8: 'sqw', h8: 'sqw', j8: 'sqw', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', g7: 'sqw', h7: 'sqw', j7: 'sqw', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', g6: 'sqw', h6: 'sqw', j6: 'sqw', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', g5: 'sqw', h5: 'sqw', j5: 'sqw', a4: 'sqb', b4: 'sqb', c4: 'sqb', d4: 'sqb', g4: 'sqw', h4: 'sqw', j4: 'sqw', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', g3: 'sqw', h3: 'sqw', j3: 'sqw', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', g2: 'sqw', h2: 'sqw', j2: 'sqw', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', g1: 'sqw', h1: 'sqw', j1: 'sqw' } },
        { at: 2.4, text: '그래서 나중에 두는 백에게 <em>덤</em>을 줘요. 덤은 보통 <em>6.5집</em>이에요.' },
        { at: 5.4, count2: { label: '백 27 + 6.5 =', n: 33.5, unit: '집' } },
        { at: 7, text: '흑 36집, 백 33.5집. <em>흑이 2.5집</em> 이겼어요. 0.5가 있어서 비기는 일이 없어요.' }] },

    { dur: 12, card: { k: '대국 예절', t: '함께 즐겁게', itemAt: 1, gap: 2.4,
      items: ['시작과 끝에 <em>인사</em>해요. “잘 부탁합니다.”', '한 번 놓은 돌은 <em>물리지 않아요</em>.', '끝나면 <em>함께 정리</em>해요. 이겨도 져도 고마워요.'] } },

    { dur: 11, card: { k: '오늘 배운 것', t: '집 세기와 덤', itemAt: 1, gap: 2,
      items: ['집은 <em>귀 → 변 → 중앙</em> 차례로 지으면 쉬워요.', '집 + 따낸 돌로 세고, <em>공배</em>는 빼요.', '백에게 <em>덤 6.5집</em>을 더해 승부를 가려요.'] } },

    { dur: 6, card: { k: '바둑 개념 돋보기를 모두 봤어요', t: '바둑 학습관 6마당', s: '9줄 판 대국까지 해 보고<br>바둑 학습관 수료증에 도전해요!' } }
  ]
};
