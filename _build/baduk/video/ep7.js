/* 바둑 개념 돋보기 7편 — 집 세기와 덤 (바둑 학습관 6마당, 긴 판)
   낱말·설명은 학습관 m6.js와 같게: 덤은 보통 6.5집(대회마다 다를 수 있어요), 점수 = 판에서 센 집 + 따낸 돌, 공배는 빼고 셈.
   9줄 판의 집 수는 모두 그 판에서 GO.area로 센 값(판의 돌은 모두 산 돌로 봄). */
window.EP = {
  no: 7, title: '집 세기와 덤',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 7편', t: '집 세기와 덤', s: '대국은 어떻게 이기고 질까요?<br>바둑 학습관 6마당' } },
    { dur: 12, card: { k: '오늘 배울 것', t: '집 세기와 덤', itemAt: 1, gap: 2.2, items: ['<em>귀 → 변 → 중앙</em>, 틈 없는 울타리로 집 짓기', '<em>공배</em>는 빼고, <em>따낸 돌</em>은 더해 집 세기', '<em>덤 6.5집</em>과 즐거운 <em>대국 예절</em>'] } },

    /* ===== 1. 집 짓기 ===== */
    { dur: 4, card: { k: '1. 집 짓기', t: '귀 → 변 → 중앙', s: '틈 없는 울타리로 집을 지어요' } },
    { dur: 16, head: '집이란?', text: '흑돌 울타리가 귀의 빈 점을 둘러쌌어요.', n: 9,
      steps: [
        { at: 0.8, put: ['d1', 'b'] },
        { at: 1.1, put: ['d2', 'b'] },
        { at: 1.4, put: ['d3', 'b'] },
        { at: 1.7, put: ['c4', 'b'] },
        { at: 2, put: ['b4', 'b'] },
        { at: 2.3, put: ['a4', 'b'] },
        { at: 3.4, marks: { a1: 'sqb', b1: 'sqb', c1: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb' }, stagger: 0.12 },
        { at: 4.6, count: { label: '흑 집', n: 9, unit: '집' } },
        { at: 7, text: '내 돌로 빈틈없이 둘러싼 빈 점이 <em>집</em>이에요. 이 흑 집은 9개예요.' }
      ] },
    { dur: 18.5, head: '귀가 집 짓기 쉬워요', text: '똑같이 4집을 짓는 데 돌이 몇 개 들까요?', n: 9,
      steps: [
        { at: 0.8, put: ['a3', 'b'] },
        { at: 1, put: ['b3', 'b'] },
        { at: 1.2, put: ['c2', 'b'] },
        { at: 1.4, put: ['c1', 'b'] },
        { at: 1.8, addMarks: { a1: 'sqb', a2: 'sqb', b1: 'sqb', b2: 'sqb' } },
        { at: 1.8, count: { label: '귀에 쓴 돌', n: 4, unit: '개' } },
        { at: 3.4, put: ['c9', 'b'] },
        { at: 3.6, put: ['c8', 'b'] },
        { at: 3.8, put: ['d7', 'b'] },
        { at: 4, put: ['e7', 'b'] },
        { at: 4.2, put: ['f8', 'b'] },
        { at: 4.4, put: ['f9', 'b'] },
        { at: 4.8, addMarks: { d9: 'sqb', e9: 'sqb', d8: 'sqb', e8: 'sqb' } },
        { at: 4.8, count: { label: '변에 쓴 돌', n: 6, unit: '개' } },
        { at: 6.2, put: ['e6', 'b'] },
        { at: 6.4, put: ['f6', 'b'] },
        { at: 6.6, put: ['g5', 'b'] },
        { at: 6.8, put: ['g4', 'b'] },
        { at: 7, put: ['f3', 'b'] },
        { at: 7.2, put: ['e3', 'b'] },
        { at: 7.4, put: ['d4', 'b'] },
        { at: 7.6, put: ['d5', 'b'] },
        { at: 8, addMarks: { e5: 'sqb', f5: 'sqb', e4: 'sqb', f4: 'sqb' } },
        { at: 8, count: { label: '중앙에 쓴 돌', n: 8, unit: '개' } },
        { at: 8.6, text: '판 가장자리가 울타리가 되어 줘서 <em>귀</em>는 돌이 가장 적게 들어요.' }
      ] },
    { dur: 19, head: '귀 → 변 → 중앙', text: '두 사람이 처음에 어디에 두는지 봐요.', n: 9,
      steps: [
        { at: 1, put: ['c3', 'b'] },
        { at: 1, addMarks: { c3: 'n:1' } },
        { at: 2, put: ['g7', 'w'] },
        { at: 2, addMarks: { g7: 'n:2' } },
        { at: 3, put: ['g3', 'b'] },
        { at: 3, addMarks: { g3: 'n:3' } },
        { at: 4, put: ['c7', 'w'] },
        { at: 4, addMarks: { c7: 'n:4' } },
        { at: 5.2, text: '먼저 네 <em>귀</em>를 차지했어요. 귀가 다 차면 이어서 <em>변</em>이에요.' },
        { at: 7.2, put: ['e3', 'b'] },
        { at: 7.2, addMarks: { e3: 'n:5' } },
        { at: 8.4, put: ['e7', 'w'] },
        { at: 8.4, addMarks: { e7: 'n:6' } },
        { at: 10.4, text: '<em>중앙</em>은 그 뒤예요. 집 짓기 쉬운 차례로 <em>귀 → 변 → 중앙</em>!' }
      ] },
    { dur: 19, head: '자주 하는 실수', text: '어떤 친구가 “흑 집 6개!” 하고 세었어요.', n: 9, stones: [['c1', 'b'], ['c2', 'b'], ['d3', 'b'], ['e3', 'b'], ['g2', 'b'], ['g1', 'b']], count: { label: '흑 집?', n: 6, unit: '개', red: true }, countAt: 1.4,
      steps: [
        { at: 1.2, marks: { d1: 'sqb', e1: 'sqb', f1: 'sqb', d2: 'sqb', e2: 'sqb', f2: 'sqb' } },
        { at: 6.6, ring: ['f3'] },
        { at: 6.6, addMarks: { f3: 'x' } },
        { at: 6.6, count: null },
        { at: 6.8, text: '울타리에 <em>틈</em>이 있어요. 틈으로 바깥과 이어져서 아직 집이 아니에요.' },
        { at: 12, ring: null },
        { at: 12, unmark: ['f3'] },
        { at: 12.2, put: ['f3', 'b'] },
        { at: 12.8, count: { label: '흑 집', n: 6, unit: '개' } },
        { at: 13, text: '틈을 막아야 <em>진짜 흑 집 6개</em>가 돼요.' }
      ] },
    { dur: 17, head: '생각해 볼까요?', text: '흑이 귀에 집을 지으려 해요. 울타리의 <em>틈</em>은 어디일까요?', n: 9, stones: [['f9', 'b'], ['f8', 'b'], ['g7', 'b'], ['j7', 'b']], think: { at: 2, sec: 4 },
      steps: [
        { at: 8.2, ring: ['h7'] },
        { at: 8.4, text: '여기가 비어 있어요! 이 점을 막으면 울타리가 닫혀요.' },
        { at: 11.6, ring: null },
        { at: 11.6, put: ['h7', 'b'] },
        { at: 12.2, marks: { g9: 'sqb', h9: 'sqb', j9: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb' }, stagger: 0.1 },
        { at: 12.6, count: { label: '흑 집', n: 6, unit: '개' } }
      ] },
    { dur: 18, head: '생각해 볼까요?', text: '빈 판의 첫 수예요. 1, 2, 3 가운데 어디가 좋을까요?', n: 9, think: { at: 2.5, sec: 4 },
      steps: [
        { at: 0.8, marks: { a5: 'n:1', c7: 'n:2', j1: 'n:3' } },
        { at: 8.2, ring: ['c7'], ringColor: '#16A34A' },
        { at: 8.2, marks: { a5: 'x', j1: 'x' } },
        { at: 8.6, put: ['c7', 'b'] },
        { at: 9, text: '<em>2</em>예요! 귀의 화점이에요. <em>1선</em>은 바깥에 집 지을 땅이 없어서 처음에 두지 않아요.' }
      ] },

    /* ===== 2. 집 세기 ===== */
    { dur: 4, card: { k: '2. 집 세기', t: '공배는 빼고, 따낸 돌은 더해요', s: '끝난 판에서 집을 세는 것을 계가라고 해요' } },
    { dur: 17.5, head: '계가', text: '더 둘 곳이 없으면 대국이 끝나요. 집을 세어 볼까요?', n: 9, stones: [['e9', 'b'], ['f9', 'w'], ['e8', 'b'], ['f8', 'w'], ['e7', 'b'], ['f7', 'w'], ['e6', 'b'], ['f6', 'w'], ['e5', 'b'], ['f5', 'w'], ['e4', 'b'], ['f4', 'w'], ['e3', 'b'], ['f3', 'w'], ['e2', 'b'], ['f2', 'w'], ['e1', 'b'], ['f1', 'w']], count2At: 4.4,
      steps: [
        { at: 1.4, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', d4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', g9: 'sqw', h9: 'sqw', j9: 'sqw', g8: 'sqw', h8: 'sqw', j8: 'sqw', g7: 'sqw', h7: 'sqw', j7: 'sqw', g6: 'sqw', h6: 'sqw', j6: 'sqw', g5: 'sqw', h5: 'sqw', j5: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: 0.03 },
        { at: 3.4, count: { label: '흑', n: 36, unit: '집' } },
        { at: 4.4, count2: { label: '백', n: 27, unit: '집' } },
        { at: 8.4, text: '끝난 판에서 집을 세어 승부를 가리는 것을 <em>계가</em>라고 해요.' }
      ] },
    { dur: 18, head: '공배', text: '흑돌과 백돌 사이에 빈 점이 남았어요.', n: 9, stones: [['a7', 'b'], ['a6', 'w'], ['b6', 'b'], ['c6', 'b'], ['d6', 'b'], ['b5', 'w'], ['d5', 'w'], ['e5', 'b'], ['f5', 'b'], ['c4', 'w'], ['e4', 'w'], ['f4', 'w'], ['g4', 'b'], ['h4', 'b'], ['j4', 'b'], ['g3', 'w'], ['j3', 'w'], ['h2', 'w']], count2At: 12,
      steps: [
        { at: 1.4, marks: { c5: 'tri', h3: 'tri' } },
        { at: 6.4, text: '양쪽 돌에 모두 닿은 빈 점은 <em>공배</em>예요. 누구의 집도 아니라서 빼고 세요.' },
        { at: 9, addMarks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', e9: 'sqb', f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', e8: 'sqb', f8: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', e7: 'sqb', f7: 'sqb', g7: 'sqb', h7: 'sqb', j7: 'sqb', e6: 'sqb', f6: 'sqb', g6: 'sqb', h6: 'sqb', j6: 'sqb', g5: 'sqb', h5: 'sqb', j5: 'sqb', a5: 'sqw', a4: 'sqw', b4: 'sqw', d4: 'sqw', a3: 'sqw', b3: 'sqw', c3: 'sqw', d3: 'sqw', e3: 'sqw', f3: 'sqw', a2: 'sqw', b2: 'sqw', c2: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', j2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: 0.03 },
        { at: 11, count: { label: '흑', n: 34, unit: '집' } },
        { at: 12, count2: { label: '백', n: 27, unit: '집' } }
      ] },
    { dur: 20, head: '따낸 돌', text: '흑이 백돌 하나를 따내 볼까요?', n: 9, stones: [['e9', 'b'], ['d8', 'b'], ['e8', 'w'], ['f8', 'b'], ['a7', 'b'], ['c7', 'b'], ['a6', 'w'], ['b6', 'b'], ['c6', 'w'], ['d6', 'b'], ['b5', 'w'], ['d5', 'w'], ['e5', 'b'], ['g5', 'b'], ['e4', 'w'], ['f4', 'b'], ['g4', 'w'], ['h4', 'b'], ['f3', 'w'], ['h3', 'w'], ['j3', 'b'], ['j2', 'w']],
      steps: [
        { at: 1.2, ring: ['e8'] },
        { at: 1.6, put: ['e7', 'b'] },
        { at: 2.3, cap: ['e8'] },
        { at: 2.3, ring: null },
        { at: 2.6, count: { label: '흑이 따낸 돌', n: 1, unit: '개' } },
        { at: 5, text: '따낸 돌 1개는 <em>1집</em>과 같아요. 따낸 돌로 상대 집을 메우니까요.' },
        { at: 13.3, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', b7: 'sqb', f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', f7: 'sqb', g7: 'sqb', h7: 'sqb', j7: 'sqb', e6: 'sqb', f6: 'sqb', g6: 'sqb', h6: 'sqb', j6: 'sqb', f5: 'sqb', h5: 'sqb', j5: 'sqb', j4: 'sqb', e8: 'sqb', d7: 'sqb', a5: 'sqw', c5: 'sqw', a4: 'sqw', b4: 'sqw', c4: 'sqw', d4: 'sqw', a3: 'sqw', b3: 'sqw', c3: 'sqw', d3: 'sqw', e3: 'sqw', g3: 'sqw', a2: 'sqw', b2: 'sqw', c2: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: 0.03 },
        { at: 14, count: { label: '흑 집 30 + 1 =', n: 31, unit: '집' } },
        { at: 13.3, text: '<em>내 점수 = 내 집 + 내가 따낸 돌</em>이에요.' }
      ] },
    { dur: 18.5, head: '자주 하는 실수', text: '어떤 친구가 흑 집을 <em>16집</em>이라고 세었어요.', stones: [['c1', 'b'], ['c2', 'b'], ['c3', 'b'], ['c4', 'b'], ['c5', 'b'], ['c6', 'b'], ['c7', 'b'], ['d1', 'w'], ['d2', 'w'], ['d3', 'w'], ['d4', 'w'], ['d5', 'w'], ['e6', 'w'], ['e7', 'w']], count: { label: '흑 집?', n: 16, unit: '집', red: true }, countAt: 1.4,
      steps: [
        { at: 1.2, marks: { a1: 'sqb', a2: 'sqb', a3: 'sqb', a4: 'sqb', a5: 'sqb', a6: 'sqb', a7: 'sqb', b1: 'sqb', b2: 'sqb', b3: 'sqb', b4: 'sqb', b5: 'sqb', b6: 'sqb', b7: 'sqb', d6: 'sqb', d7: 'sqb' } },
        { at: 6.6, marks: { a1: 'sqb', a2: 'sqb', a3: 'sqb', a4: 'sqb', a5: 'sqb', a6: 'sqb', a7: 'sqb', b1: 'sqb', b2: 'sqb', b3: 'sqb', b4: 'sqb', b5: 'sqb', b6: 'sqb', b7: 'sqb', d6: 'x', d7: 'x' } },
        { at: 6.6, ring: ['d6', 'd7'] },
        { at: 6.8, text: 'x 자리는 백돌에도 닿아 있는 <em>공배</em>예요. 빼고 세면 흑 집은 <em>14집</em>이에요.' },
        { at: 9, count: { label: '흑 집', n: 14, unit: '집' } }
      ] },
    { dur: 15, head: '생각해 볼까요?', text: '공배는 빼고 세어요. <em>흑 집</em>은 몇 집일까요?', n: 9, stones: [['c9', 'b'], ['d9', 'w'], ['c8', 'b'], ['e8', 'w'], ['c7', 'b'], ['d7', 'w'], ['d6', 'b'], ['e6', 'w'], ['e5', 'b'], ['f5', 'w'], ['e4', 'b'], ['g4', 'w'], ['e3', 'b'], ['f3', 'w'], ['f2', 'b'], ['g2', 'w'], ['g1', 'b'], ['h1', 'w']], think: { at: 1.8, sec: 4 },
      steps: [
        { at: 7.6, marks: { d8: 'tri', f4: 'tri', a9: 'sqb', b9: 'sqb', a8: 'sqb', b8: 'sqb', a7: 'sqb', b7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', d4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', e2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', e1: 'sqb', f1: 'sqb' }, stagger: 0.03 },
        { at: 8.2, count: { label: '흑 집', n: 32, unit: '집' } },
        { at: 8.2, text: '세모 2개는 공배라서 빼요. 흑 집은 <em>32집</em>이에요.' }
      ] },
    { dur: 18.5, head: '생각해 볼까요?', text: '흑 집은 33집, 흑이 따낸 돌은 3개예요. <em>흑 점수</em>는 몇 집일까요?', n: 9, stones: [['e9', 'w'], ['f9', 'b'], ['f8', 'w'], ['g8', 'b'], ['e7', 'w'], ['f7', 'b'], ['f6', 'w'], ['g6', 'b'], ['e5', 'w'], ['f5', 'b'], ['d4', 'w'], ['e4', 'b'], ['c3', 'w'], ['d3', 'b'], ['b2', 'w'], ['c2', 'b'], ['c1', 'w'], ['d1', 'b']], count: { label: '흑 집', n: 33, unit: '집' }, countAt: 0.8, think: { at: 3, sec: 4 },
      steps: [
        { at: 0.6, marks: { g9: 'sqb', h9: 'sqb', j9: 'sqb', h8: 'sqb', j8: 'sqb', g7: 'sqb', h7: 'sqb', j7: 'sqb', h6: 'sqb', j6: 'sqb', g5: 'sqb', h5: 'sqb', j5: 'sqb', f4: 'sqb', g4: 'sqb', h4: 'sqb', j4: 'sqb', e3: 'sqb', f3: 'sqb', g3: 'sqb', h3: 'sqb', j3: 'sqb', d2: 'sqb', e2: 'sqb', f2: 'sqb', g2: 'sqb', h2: 'sqb', j2: 'sqb', e1: 'sqb', f1: 'sqb', g1: 'sqb', h1: 'sqb', j1: 'sqb' }, stagger: 0.02 },
        { at: 10, count: { label: '흑 33 + 3 =', n: 36, unit: '집' } },
        { at: 10.2, text: '흑 집 + 흑이 따낸 돌이니까 <em>36집</em>이에요.' }
      ] },

    /* ===== 3. 덤 ===== */
    { dur: 4, card: { k: '3. 덤', t: '백에게 6.5집', s: '먼저 두는 흑이 조금 유리하니까요' } },
    { dur: 16, head: '덤', text: '바둑은 흑이 먼저 둬서 조금 유리해요.', n: 9, stones: [['e9', 'b'], ['f9', 'w'], ['e8', 'b'], ['f8', 'w'], ['e7', 'b'], ['f7', 'w'], ['e6', 'b'], ['f6', 'w'], ['e5', 'b'], ['f5', 'w'], ['e4', 'b'], ['f4', 'w'], ['e3', 'b'], ['f3', 'w'], ['e2', 'b'], ['f2', 'w'], ['e1', 'b'], ['f1', 'w']], count: { label: '흑', n: 36, unit: '집' }, count2: { label: '백', n: 27, unit: '집' }, countAt: 0, count2At: 0,
      steps: [
        { at: 0, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', d4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', g9: 'sqw', h9: 'sqw', j9: 'sqw', g8: 'sqw', h8: 'sqw', j8: 'sqw', g7: 'sqw', h7: 'sqw', j7: 'sqw', g6: 'sqw', h6: 'sqw', j6: 'sqw', g5: 'sqw', h5: 'sqw', j5: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' } },
        { at: 6.2, text: '그래서 나중에 두는 백에게 점수를 더 줘요. 이것을 <em>덤</em>이라고 해요.' }
      ] },
    { dur: 20, head: '덤 6.5집', text: '덤은 보통 <em>6.5집</em>이에요(대회마다 다를 수 있어요).', n: 9, stones: [['e9', 'b'], ['f9', 'w'], ['e8', 'b'], ['f8', 'w'], ['e7', 'b'], ['f7', 'w'], ['e6', 'b'], ['f6', 'w'], ['e5', 'b'], ['f5', 'w'], ['e4', 'b'], ['f4', 'w'], ['e3', 'b'], ['f3', 'w'], ['e2', 'b'], ['f2', 'w'], ['e1', 'b'], ['f1', 'w']], count: { label: '흑', n: 36, unit: '집' }, count2: { label: '백', n: 27, unit: '집' }, countAt: 0, count2At: 0,
      steps: [
        { at: 0, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', d4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', g9: 'sqw', h9: 'sqw', j9: 'sqw', g8: 'sqw', h8: 'sqw', j8: 'sqw', g7: 'sqw', h7: 'sqw', j7: 'sqw', g6: 'sqw', h6: 'sqw', j6: 'sqw', g5: 'sqw', h5: 'sqw', j5: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' } },
        { at: 3, count2: { label: '백 27 + 6.5 =', n: 33.5, unit: '집' } },
        { at: 8.6, text: '흑 36집, 백 33.5집. <em>흑이 2.5집</em> 이겼어요. 0.5가 있어서 비기는 일이 없어요.' }
      ] },
    { dur: 18, head: '덤이 승부를 바꿔요', text: '흑 33집, 백 29집. 덤이 없으면 흑이 4집 더 많아요.', n: 9, stones: [['g7', 'b'], ['h7', 'b'], ['j7', 'b'], ['f6', 'b'], ['g6', 'w'], ['j6', 'w'], ['c5', 'b'], ['e5', 'b'], ['f5', 'w'], ['h5', 'w'], ['b4', 'b'], ['c4', 'w'], ['d4', 'b'], ['e4', 'w'], ['a3', 'b'], ['b3', 'w'], ['d3', 'w'], ['a2', 'w']], count: { label: '흑', n: 33, unit: '집' }, count2: { label: '백', n: 29, unit: '집' }, countAt: 0.6, count2At: 0.6,
      steps: [
        { at: 0.4, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', e9: 'sqb', f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', e8: 'sqb', f8: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', e7: 'sqb', f7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', e6: 'sqb', a5: 'sqb', b5: 'sqb', d5: 'sqb', a4: 'sqb', g5: 'sqw', j5: 'sqw', f4: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', c3: 'sqw', e3: 'sqw', f3: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', b2: 'sqw', c2: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw', h6: 'tri' }, stagger: 0.02 },
        { at: 8.4, count2: { label: '백 29 + 6.5 =', n: 35.5, unit: '집' } },
        { at: 8.6, text: '덤을 더하면 백 35.5집. 이번에는 <em>백이 2.5집</em> 이겨요.' }
      ] },
    { dur: 17.5, head: '자주 하는 실수', text: '어떤 친구가 덤을 <em>흑</em>에게 더했어요.', n: 9, stones: [['a7', 'b'], ['a6', 'w'], ['b6', 'b'], ['c6', 'b'], ['d6', 'b'], ['b5', 'w'], ['d5', 'w'], ['e5', 'b'], ['f5', 'b'], ['c4', 'w'], ['e4', 'w'], ['f4', 'w'], ['g4', 'b'], ['h4', 'b'], ['j4', 'b'], ['g3', 'w'], ['j3', 'w'], ['h2', 'w']], count: { label: '흑 34 + 6.5 =', n: 40.5, unit: '집', red: true }, count2: { label: '백', n: 27, unit: '집' }, countAt: 0.8, count2At: 0.8,
      steps: [
        { at: 0.4, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', e9: 'sqb', f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', e8: 'sqb', f8: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', e7: 'sqb', f7: 'sqb', g7: 'sqb', h7: 'sqb', j7: 'sqb', e6: 'sqb', f6: 'sqb', g6: 'sqb', h6: 'sqb', j6: 'sqb', g5: 'sqb', h5: 'sqb', j5: 'sqb', a5: 'sqw', a4: 'sqw', b4: 'sqw', d4: 'sqw', a3: 'sqw', b3: 'sqw', c3: 'sqw', d3: 'sqw', e3: 'sqw', f3: 'sqw', a2: 'sqw', b2: 'sqw', c2: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', j2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw', c5: 'tri', h3: 'tri' }, stagger: 0.02 },
        { at: 6, count: { label: '흑', n: 34, unit: '집' } },
        { at: 6.4, count2: { label: '백 27 + 6.5 =', n: 33.5, unit: '집' } },
        { at: 6.2, text: '덤은 나중에 두는 <em>백</em>에게 더해요. 34 대 33.5, <em>흑이 0.5집</em> 이겨요.' }
      ] },
    { dur: 18, head: '생각해 볼까요?', text: '흑 34집, 백 28집이에요. 덤을 더하면 누가 이길까요?', n: 9, stones: [['h8', 'w'], ['g7', 'w'], ['h7', 'b'], ['j7', 'w'], ['d6', 'w'], ['f6', 'w'], ['g6', 'b'], ['j6', 'b'], ['a5', 'w'], ['c5', 'w'], ['e5', 'w'], ['f5', 'b'], ['a4', 'b'], ['b4', 'w'], ['c4', 'b'], ['d4', 'b'], ['e4', 'b'], ['b3', 'b']], count: { label: '흑', n: 34, unit: '집' }, count2: { label: '백', n: 28, unit: '집' }, countAt: 0.8, count2At: 0.8, think: { at: 2, sec: 4 },
      steps: [
        { at: 0.4, marks: { h6: 'sqb', g5: 'sqb', h5: 'sqb', j5: 'sqb', f4: 'sqb', g4: 'sqb', h4: 'sqb', j4: 'sqb', a3: 'sqb', c3: 'sqb', d3: 'sqb', e3: 'sqb', f3: 'sqb', g3: 'sqb', h3: 'sqb', j3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', e2: 'sqb', f2: 'sqb', g2: 'sqb', h2: 'sqb', j2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', e1: 'sqb', f1: 'sqb', g1: 'sqb', h1: 'sqb', j1: 'sqb', a9: 'sqw', b9: 'sqw', c9: 'sqw', d9: 'sqw', e9: 'sqw', f9: 'sqw', g9: 'sqw', h9: 'sqw', j9: 'sqw', a8: 'sqw', b8: 'sqw', c8: 'sqw', d8: 'sqw', e8: 'sqw', f8: 'sqw', g8: 'sqw', j8: 'sqw', a7: 'sqw', b7: 'sqw', c7: 'sqw', d7: 'sqw', e7: 'sqw', f7: 'sqw', a6: 'sqw', b6: 'sqw', c6: 'sqw', e6: 'sqw', b5: 'sqw', d5: 'tri' }, stagger: 0.02 },
        { at: 8.6, count2: { label: '백 28 + 6.5 =', n: 34.5, unit: '집' } },
        { at: 8.8, text: '백 34.5집! 6집이 적어도 덤 덕분에 <em>백이 0.5집</em> 이겨요.' }
      ] },
    { dur: 15, head: '생각해 볼까요?', text: '흑과 백이 똑같이 31집이에요. 비길까요?', n: 9, stones: [['a8', 'w'], ['a7', 'b'], ['b7', 'w'], ['b6', 'b'], ['c6', 'w'], ['e6', 'w'], ['c5', 'b'], ['d5', 'w'], ['e5', 'b'], ['f5', 'w'], ['h5', 'w'], ['d4', 'b'], ['f4', 'b'], ['g4', 'w'], ['j4', 'w'], ['g3', 'b'], ['h3', 'b'], ['j3', 'b']], count: { label: '흑', n: 31, unit: '집' }, count2: { label: '백', n: 31, unit: '집' }, countAt: 0.8, count2At: 0.8, think: { at: 1.6, sec: 4 },
      steps: [
        { at: 0.4, marks: { a6: 'sqb', a5: 'sqb', b5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', e4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', e3: 'sqb', f3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', e2: 'sqb', f2: 'sqb', g2: 'sqb', h2: 'sqb', j2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', e1: 'sqb', f1: 'sqb', g1: 'sqb', h1: 'sqb', j1: 'sqb', a9: 'sqw', b9: 'sqw', c9: 'sqw', d9: 'sqw', e9: 'sqw', f9: 'sqw', g9: 'sqw', h9: 'sqw', j9: 'sqw', b8: 'sqw', c8: 'sqw', d8: 'sqw', e8: 'sqw', f8: 'sqw', g8: 'sqw', h8: 'sqw', j8: 'sqw', c7: 'sqw', d7: 'sqw', e7: 'sqw', f7: 'sqw', g7: 'sqw', h7: 'sqw', j7: 'sqw', d6: 'sqw', f6: 'sqw', g6: 'sqw', h6: 'sqw', j6: 'sqw', g5: 'sqw', j5: 'sqw', h4: 'tri' }, stagger: 0.02 },
        { at: 7.2, count2: { label: '백 31 + 6.5 =', n: 37.5, unit: '집' } },
        { at: 7.4, text: '아니요! 집이 같으면 덤 때문에 <em>백이 6.5집</em> 이겨요.' }
      ] },

    /* ===== 4. 대국 예절 ===== */
    { dur: 4, card: { k: '4. 대국 예절', t: '함께 즐겁게', s: '바둑은 인사로 시작해 인사로 끝나요' } },
    { dur: 19, head: '인사와 돌 잡기', text: '바둑은 <em>인사</em>로 시작해요. 고개 숙여 “잘 부탁합니다.”', n: 9,
      steps: [
        { at: 9, put: ['c3', 'b'] },
        { at: 9.6, text: '돌은 <em>집게손가락과 가운뎃손가락</em> 사이에 끼워 살짝 놓아요.' }
      ] },
    { dur: 19, head: '하나씩, 물리지 않기', text: '내 차례가 되면 통에서 돌을 <em>하나씩</em> 꺼내 놓아요.', n: 9, stones: [['c3', 'b']],
      steps: [
        { at: 1, put: ['g7', 'w'] },
        { at: 2.6, put: ['g3', 'b'] },
        { at: 4.2, put: ['c7', 'w'] },
        { at: 8, text: '한 번 놓은 돌은 다시 들어 옮기지 않아요. 이것을 <em>물리지 않는다</em>고 해요.' }
      ] },
    { dur: 17.5, head: '끝나면 함께 정리', text: '대국이 끝나면 이겨도 져도 “잘 두었습니다.” 하고 인사해요.', n: 9, stones: [['c3', 'b'], ['g7', 'w'], ['g3', 'b'], ['c7', 'w'], ['e3', 'b'], ['e7', 'w'], ['d5', 'b'], ['f5', 'w']],
      steps: [
        { at: 9, text: '그리고 <em>두 사람이 함께</em> 돌을 통에 담아 정리해요.' },
        { at: 10, remove: ['c3'] },
        { at: 10.6, remove: ['g7'] },
        { at: 11.2, remove: ['g3'] },
        { at: 11.8, remove: ['c7'] },
        { at: 12.4, remove: ['e3'] },
        { at: 13, remove: ['e7'] },
        { at: 13.6, remove: ['d5'] },
        { at: 14.2, remove: ['f5'] }
      ] },
    { dur: 17, head: '자주 하는 실수', text: '흑이 돌을 놓고 나서 마음이 바뀌었어요.', n: 9, stones: [['c3', 'b'], ['g7', 'w'], ['g3', 'b'], ['c7', 'w'], ['e3', 'b'], ['e7', 'w']],
      steps: [
        { at: 0.8, put: ['d5', 'b'] },
        { at: 3, remove: ['d5'] },
        { at: 3.4, put: ['e5', 'b'] },
        { at: 4.2, addMarks: { e5: 'x' } },
        { at: 4.2, label: ['e5', '안 돼요!'] },
        { at: 6.6, text: '놓은 돌을 다시 들어 옮기면 안 돼요. 놓기 전에 <em>충분히 생각</em>해요.' },
        { at: 8.4, label: null },
        { at: 8.4, unmark: ['e5'] },
        { at: 8.4, remove: ['e5'] },
        { at: 8.8, put: ['d5', 'b'] },
        { at: 9.2, addMarks: { d5: 'ok' } }
      ] },
    { dur: 16.5, head: '생각해 볼까요?', text: '상대가 오래 생각하고 있어요. 나는 어떻게 할까요?', n: 9, stones: [['c3', 'b'], ['g7', 'w'], ['g3', 'b'], ['c7', 'w'], ['e3', 'b'], ['e7', 'w'], ['d5', 'b']], think: { at: 2, sec: 4 },
      steps: [
        { at: 8.4, text: '통 속 돌을 짤그락거리지 않고 <em>조용히 기다려요</em>.' }
      ] },
    { dur: 16, head: '생각해 볼까요?', text: '대국이 끝났는데 내가 졌어요. 어떻게 할까요?', n: 9, stones: [['c3', 'b'], ['g7', 'w'], ['g3', 'b'], ['c7', 'w'], ['e3', 'b'], ['e7', 'w'], ['d5', 'b'], ['f5', 'w']], think: { at: 1.8, sec: 4 },
      steps: [
        { at: 7.4, text: '“잘 두었습니다.” 하고 인사해요. 그리고 <em>함께 정리</em>해요.' },
        { at: 10, remove: ['c3'] },
        { at: 10.5, remove: ['g7'] },
        { at: 11, remove: ['g3'] },
        { at: 11.5, remove: ['c7'] },
        { at: 12, remove: ['e3'] },
        { at: 12.5, remove: ['e7'] },
        { at: 13, remove: ['d5'] },
        { at: 13.5, remove: ['f5'] }
      ] },

    /* ===== 정리 퀴즈 ===== */
    { dur: 17, head: '정리 퀴즈 1', text: '울타리를 잘 보세요. 흑 집은 몇 집일까요?', n: 9, stones: [['f1', 'b'], ['f2', 'b'], ['f3', 'b'], ['g4', 'b'], ['j4', 'b']], think: { at: 1.8, sec: 4 },
      steps: [
        { at: 7, ring: ['h4'] },
        { at: 7.2, text: '틈이 있어서 <em>아직 집이 아니에요</em>. 틈을 막아야 9집이 돼요.' },
        { at: 12, ring: null },
        { at: 12, put: ['h4', 'b'] },
        { at: 12.6, marks: { g1: 'sqb', h1: 'sqb', j1: 'sqb', g2: 'sqb', h2: 'sqb', j2: 'sqb', g3: 'sqb', h3: 'sqb', j3: 'sqb' }, stagger: 0.1 },
        { at: 13.4, count: { label: '흑 집', n: 9, unit: '집' } }
      ] },
    { dur: 14, head: '정리 퀴즈 2', text: '공배는 몇 개이고, <em>백 집</em>은 몇 집일까요?', n: 9, stones: [['h7', 'b'], ['e6', 'b'], ['f6', 'b'], ['g6', 'b'], ['h6', 'w'], ['j6', 'b'], ['d5', 'b'], ['e5', 'w'], ['g5', 'w'], ['j5', 'w'], ['a4', 'b'], ['b4', 'b'], ['c4', 'b'], ['d4', 'w'], ['f4', 'w'], ['a3', 'w'], ['c3', 'w'], ['b2', 'w']], think: { at: 1.6, sec: 4 }, count2At: 8.2,
      steps: [
        { at: 6.8, marks: { f5: 'tri', b3: 'tri' } },
        { at: 6.8, count: { label: '공배', n: 2, unit: '개' } },
        { at: 7.6, addMarks: { h5: 'sqw', e4: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', d3: 'sqw', e3: 'sqw', f3: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', a2: 'sqw', c2: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: 0.02 },
        { at: 8.2, count2: { label: '백 집', n: 28, unit: '집' } },
        { at: 7, text: '공배 2개는 빼요. 백 집은 <em>28집</em>이에요.' }
      ] },
    { dur: 20, head: '정리 퀴즈 3', text: '흑이 따낸 돌 2개, 백이 따낸 돌 1개예요. 덤까지 세면 누가 이길까요?', n: 9, stones: [['g9', 'b'], ['h9', 'w'], ['f8', 'b'], ['g8', 'w'], ['g7', 'b'], ['h7', 'w'], ['f6', 'b'], ['g6', 'w'], ['e5', 'b'], ['f5', 'w'], ['d4', 'b'], ['e4', 'w'], ['c3', 'b'], ['d3', 'w'], ['c2', 'b'], ['e2', 'w'], ['c1', 'b'], ['d1', 'w']], count: { label: '흑 집', n: 35, unit: '집' }, count2: { label: '백 집', n: 27, unit: '집' }, countAt: 0.8, count2At: 0.8, think: { at: 3, sec: 4 },
      steps: [
        { at: 0.4, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', e9: 'sqb', f9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', e8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', e7: 'sqb', f7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', e6: 'sqb', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', a3: 'sqb', b3: 'sqb', a2: 'sqb', b2: 'sqb', a1: 'sqb', b1: 'sqb', j9: 'sqw', h8: 'sqw', j8: 'sqw', j7: 'sqw', h6: 'sqw', j6: 'sqw', g5: 'sqw', h5: 'sqw', j5: 'sqw', f4: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', e3: 'sqw', f3: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw', d2: 'tri' }, stagger: 0.02 },
        { at: 11, count: { label: '흑 35 + 2 =', n: 37, unit: '집' } },
        { at: 11.6, count2: { label: '백 27 + 1 + 6.5 =', n: 34.5, unit: '집' } },
        { at: 11.2, text: '흑 37집, 백 34.5집. <em>흑이 2.5집</em> 이겨요.' }
      ] },
    { dur: 15, card: { k: '오늘 배운 것', t: '집 세기와 덤', itemAt: 1, gap: 2.4, items: ['집은 <em>귀 → 변 → 중앙</em>, 틈 없는 울타리로 지어요.', '<em>공배</em>는 빼고, <em>따낸 돌</em>은 더해 세요.', '백에게 <em>덤 6.5집</em>! 0.5 때문에 비기지 않아요.', '<em>인사</em>하고, <em>물리지 않고</em>, <em>함께 정리</em>해요.'] } },
    { dur: 7, card: { k: '직접 해 봐요 · 바둑 개념 돋보기 마지막 편', t: '바둑 학습관 6마당', s: '9줄 판 대국까지 해 보고<br>바둑 학습관 수료증에 도전해요!' } }
  ]
};
