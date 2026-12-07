/* 바둑 개념 돋보기 7편 — 집 세기와 덤 (바둑 학습관 6마당, 긴 판)
   낱말·설명은 학습관 m6.js와 같게: 덤은 보통 6.5집(대회마다 다를 수 있어요), 점수 = 판에서 센 집 + 따낸 돌, 공배는 빼고 셈.
   9줄 판의 집 수는 모두 그 판에서 GO.area로 센 값(판의 돌은 모두 산 돌로 봄). */
window.EP = {
  no: 7, title: '집 세기와 덤',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 7편', t: '집 세기와 덤', s: '대국은 어떻게 이기고 질까요?<br>바둑 학습관 6마당' } },
    { dur: 10, card: { k: '오늘 배울 것', t: '집 세기와 덤', itemAt: 1, gap: 1.8, items: ['<em>귀 → 변 → 중앙</em>, 틈 없는 울타리', '<em>공배</em>는 빼고 <em>따낸 돌</em>은 더하기', '<em>덤 6.5집</em>과 <em>대국 예절</em>'] } },

    /* ===== 1. 집 짓기 ===== */
    { dur: 4, card: { k: '1. 집 짓기', t: '귀 → 변 → 중앙', s: '틈 없는 울타리로 집을 지어요' } },
    { dur: 8, head: '집이란?', text: '내 돌로 빈틈없이 둘러싼 빈 점이 <em>집</em>이에요.', n: 9,
      steps: [
        { at: 0.6, put: ['d1', 'b'] },
        { at: 0.85, put: ['d2', 'b'] },
        { at: 1.1, put: ['d3', 'b'] },
        { at: 1.35, put: ['c4', 'b'] },
        { at: 1.6, put: ['b4', 'b'] },
        { at: 1.85, put: ['a4', 'b'] },
        { at: 2.6, marks: { a1: 'sqb', b1: 'sqb', c1: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb' }, stagger: 0.1 },
        { at: 3.6, count: { label: '흑 집', n: 9, unit: '집' } }
      ] },
    { dur: 17, head: '귀가 집 짓기 쉬워요', text: '같은 4집을 짓는 데 돌이 몇 개 들까요?', n: 9,
      steps: [
        { at: 0.6, put: ['a3', 'b'] },
        { at: 0.8, put: ['b3', 'b'] },
        { at: 1, put: ['c2', 'b'] },
        { at: 1.2, put: ['c1', 'b'] },
        { at: 1.5, addMarks: { a1: 'sqb', a2: 'sqb', b1: 'sqb', b2: 'sqb' } },
        { at: 1.5, count: { label: '귀에 쓴 돌', n: 4, unit: '개' } },
        { at: 2.6, put: ['c9', 'b'] },
        { at: 2.8, put: ['c8', 'b'] },
        { at: 3, put: ['d7', 'b'] },
        { at: 3.2, put: ['e7', 'b'] },
        { at: 3.4, put: ['f8', 'b'] },
        { at: 3.6, put: ['f9', 'b'] },
        { at: 3.9, addMarks: { d9: 'sqb', e9: 'sqb', d8: 'sqb', e8: 'sqb' } },
        { at: 3.9, count: { label: '변에 쓴 돌', n: 6, unit: '개' } },
        { at: 5, put: ['e6', 'b'] },
        { at: 5.2, put: ['f6', 'b'] },
        { at: 5.4, put: ['g5', 'b'] },
        { at: 5.6, put: ['g4', 'b'] },
        { at: 5.8, put: ['f3', 'b'] },
        { at: 6, put: ['e3', 'b'] },
        { at: 6.2, put: ['d4', 'b'] },
        { at: 6.4, put: ['d5', 'b'] },
        { at: 6.7, addMarks: { e5: 'sqb', f5: 'sqb', e4: 'sqb', f4: 'sqb' } },
        { at: 6.7, count: { label: '중앙에 쓴 돌', n: 8, unit: '개' } },
        { at: 7.5, text: '가장자리가 울타리 역할을 해서 <em>귀</em>는 돌이 가장 적어요.' }
      ] },
    { dur: 9.5, head: '귀 → 변 → 중앙', text: '처음엔 <em>귀</em>, 귀가 다 차면 <em>변</em>, 그다음이 <em>중앙</em>이에요.', n: 9,
      steps: [
        { at: 1, put: ['c3', 'b'] },
        { at: 1, addMarks: { c3: 'n:1' } },
        { at: 1.8, put: ['g7', 'w'] },
        { at: 1.8, addMarks: { g7: 'n:2' } },
        { at: 2.6, put: ['g3', 'b'] },
        { at: 2.6, addMarks: { g3: 'n:3' } },
        { at: 3.4, put: ['c7', 'w'] },
        { at: 3.4, addMarks: { c7: 'n:4' } },
        { at: 5.4, put: ['e3', 'b'] },
        { at: 5.4, addMarks: { e3: 'n:5' } },
        { at: 6.4, put: ['e7', 'w'] },
        { at: 6.4, addMarks: { e7: 'n:6' } }
      ] },
    { dur: 16, head: '자주 하는 실수', text: '“흑 집 6개!” 맞을까요?', n: 9, stones: [['c1', 'b'], ['c2', 'b'], ['d3', 'b'], ['e3', 'b'], ['g2', 'b'], ['g1', 'b']], count: { label: '흑 집?', n: 6, unit: '개', red: true }, countAt: 1.2,
      steps: [
        { at: 1, marks: { d1: 'sqb', e1: 'sqb', f1: 'sqb', d2: 'sqb', e2: 'sqb', f2: 'sqb' } },
        { at: 5.5, ring: ['f3'] },
        { at: 5.5, addMarks: { f3: 'x' } },
        { at: 5.5, count: null },
        { at: 5.5, text: '울타리에 <em>틈</em>이 있어서 아직 집이 아니에요. 막아야 집이 돼요.' },
        { at: 9.5, ring: null },
        { at: 9.5, unmark: ['f3'] },
        { at: 9.5, put: ['f3', 'b'] },
        { at: 10.1, count: { label: '흑 집', n: 6, unit: '개' } }
      ] },
    { dur: 14.5, head: '생각해 볼까요?', text: '흑 울타리의 <em>틈</em>은 어디일까요?', n: 9, stones: [['f9', 'b'], ['f8', 'b'], ['g7', 'b'], ['j7', 'b']], think: { at: 1.5, sec: 4 },
      steps: [
        { at: 6, ring: ['h7'] },
        { at: 6, text: '여기예요! 이 점을 막으면 흑 집 6개가 돼요.' },
        { at: 7.6, ring: null },
        { at: 7.6, put: ['h7', 'b'] },
        { at: 8.2, marks: { g9: 'sqb', h9: 'sqb', j9: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb' }, stagger: 0.1 },
        { at: 8.6, count: { label: '흑 집', n: 6, unit: '개' } }
      ] },
    { dur: 14.5, head: '생각해 볼까요?', text: '첫 수로 좋은 곳은 어디일까요?', n: 9, think: { at: 1.5, sec: 4 },
      steps: [
        { at: 0.6, marks: { a5: 'n:1', c7: 'n:2', j1: 'n:3' } },
        { at: 6, ring: ['c7'], ringColor: '#16A34A' },
        { at: 6, marks: { a5: 'x', j1: 'x' } },
        { at: 6.3, put: ['c7', 'b'] },
        { at: 6, text: '<em>2</em>, 귀의 화점! <em>1선</em>은 처음에 두지 않아요.' }
      ] },

    /* ===== 2. 집 세기 ===== */
    { dur: 4, card: { k: '2. 집 세기', t: '공배는 빼고, 따낸 돌은 더해요', s: '끝난 판에서 집을 세는 것을 계가라고 해요' } },
    { dur: 10, head: '계가', text: '대국이 끝나면 집을 세어 승부를 가려요. 이것이 <em>계가</em>예요.', n: 9, stones: [['e9', 'b'], ['f9', 'w'], ['e8', 'b'], ['f8', 'w'], ['e7', 'b'], ['f7', 'w'], ['e6', 'b'], ['f6', 'w'], ['e5', 'b'], ['f5', 'w'], ['e4', 'b'], ['f4', 'w'], ['e3', 'b'], ['f3', 'w'], ['e2', 'b'], ['f2', 'w'], ['e1', 'b'], ['f1', 'w']], count2At: 3.6,
      steps: [
        { at: 1, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', d4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', g9: 'sqw', h9: 'sqw', j9: 'sqw', g8: 'sqw', h8: 'sqw', j8: 'sqw', g7: 'sqw', h7: 'sqw', j7: 'sqw', g6: 'sqw', h6: 'sqw', j6: 'sqw', g5: 'sqw', h5: 'sqw', j5: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: 0.03 },
        { at: 2.8, count: { label: '흑', n: 36, unit: '집' } },
        { at: 3.6, count2: { label: '백', n: 27, unit: '집' } }
      ] },
    { dur: 15.5, head: '공배', text: '흑돌과 백돌 사이에 남은 빈 점은 <em>공배</em>예요.', n: 9, stones: [['a7', 'b'], ['b7', 'b'], ['a6', 'w'], ['b6', 'b'], ['c6', 'b'], ['d6', 'b'], ['e6', 'b'], ['a5', 'w'], ['b5', 'w'], ['d5', 'w'], ['e5', 'b'], ['f5', 'b'], ['g5', 'b'], ['h5', 'b'], ['b4', 'w'], ['c4', 'w'], ['d4', 'w'], ['e4', 'w'], ['g4', 'w'], ['h4', 'b'], ['j4', 'b'], ['e3', 'w'], ['f3', 'w'], ['g3', 'w'], ['h3', 'w'], ['j3', 'w']], count2At: 10.5,
      steps: [
        { at: 1.2, marks: { c5: 'tri', f4: 'tri' } },
        { at: 7.7, text: '공배는 누구의 집도 아니라서 <em>빼고</em> 세어요.' },
        { at: 8.1, addMarks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', e9: 'sqb', f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', e8: 'sqb', f8: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', c7: 'sqb', d7: 'sqb', e7: 'sqb', f7: 'sqb', g7: 'sqb', h7: 'sqb', j7: 'sqb', f6: 'sqb', g6: 'sqb', h6: 'sqb', j6: 'sqb', j5: 'sqb', a4: 'sqw', a3: 'sqw', b3: 'sqw', c3: 'sqw', d3: 'sqw', a2: 'sqw', b2: 'sqw', c2: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: 0.02 },
        { at: 9.7, count: { label: '흑', n: 30, unit: '집' } },
        { at: 10.5, count2: { label: '백', n: 23, unit: '집' } }
      ] },
    { dur: 15.5, head: '따낸 돌', text: '흑이 백돌 하나를 따냈어요.', n: 9, stones: [['e9', 'b'], ['d8', 'b'], ['e8', 'w'], ['f8', 'b'], ['a6', 'b'], ['b6', 'b'], ['c6', 'b'], ['d6', 'b'], ['e6', 'b'], ['a5', 'w'], ['b5', 'w'], ['c5', 'w'], ['d5', 'w'], ['e5', 'b'], ['f5', 'b'], ['g5', 'b'], ['h5', 'b'], ['j5', 'b'], ['d4', 'w'], ['e4', 'w'], ['f4', 'w'], ['g4', 'w'], ['h4', 'b'], ['j4', 'w'], ['g3', 'w'], ['h3', 'w'], ['j3', 'w']],
      steps: [
        { at: 0.6, ring: ['e8'] },
        { at: 1.2, put: ['e7', 'b'] },
        { at: 1.9, cap: ['e8'] },
        { at: 1.9, ring: null },
        { at: 2.2, count: { label: '흑이 따낸 돌', n: 1, unit: '개' } },
        { at: 5.5, text: '따낸 돌로 상대 집을 메워서 <em>따낸 돌 1개 = 1집</em>이에요.' },
        { at: 8.5, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', f7: 'sqb', g7: 'sqb', h7: 'sqb', j7: 'sqb', f6: 'sqb', g6: 'sqb', h6: 'sqb', j6: 'sqb', e8: 'sqb', a4: 'sqw', b4: 'sqw', c4: 'sqw', a3: 'sqw', b3: 'sqw', c3: 'sqw', d3: 'sqw', e3: 'sqw', f3: 'sqw', a2: 'sqw', b2: 'sqw', c2: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: 0.03 },
        { at: 10.1, count: { label: '흑 집 27 + 1 =', n: 28, unit: '집' } }
      ] },
    { dur: 14.5, head: '자주 하는 실수', text: '“흑 집 16집!” 맞을까요?', stones: [['c1', 'b'], ['c2', 'b'], ['c3', 'b'], ['c4', 'b'], ['c5', 'b'], ['c6', 'b'], ['c7', 'b'], ['d1', 'w'], ['d2', 'w'], ['d3', 'w'], ['d4', 'w'], ['d5', 'w'], ['e6', 'w'], ['e7', 'w']], count: { label: '흑 집?', n: 16, unit: '집', red: true }, countAt: 1.2,
      steps: [
        { at: 1, marks: { a1: 'sqb', a2: 'sqb', a3: 'sqb', a4: 'sqb', a5: 'sqb', a6: 'sqb', a7: 'sqb', b1: 'sqb', b2: 'sqb', b3: 'sqb', b4: 'sqb', b5: 'sqb', b6: 'sqb', b7: 'sqb', d6: 'sqb', d7: 'sqb' } },
        { at: 5.7, marks: { a1: 'sqb', a2: 'sqb', a3: 'sqb', a4: 'sqb', a5: 'sqb', a6: 'sqb', a7: 'sqb', b1: 'sqb', b2: 'sqb', b3: 'sqb', b4: 'sqb', b5: 'sqb', b6: 'sqb', b7: 'sqb', d6: 'x', d7: 'x' } },
        { at: 5.7, ring: ['d6', 'd7'] },
        { at: 5.7, text: 'x 자리는 <em>공배</em>예요. 빼면 흑 집은 <em>14집</em>이에요.' },
        { at: 7.2, count: { label: '흑 집', n: 14, unit: '집' } }
      ] },
    { dur: 14, head: '생각해 볼까요?', text: '공배는 빼고, <em>흑 집</em>은 몇 집일까요?', n: 9, stones: [['c9', 'b'], ['d9', 'w'], ['e9', 'w'], ['c8', 'b'], ['e8', 'w'], ['c7', 'b'], ['d7', 'w'], ['e7', 'w'], ['c6', 'b'], ['d6', 'w'], ['e6', 'w'], ['c5', 'b'], ['d5', 'b'], ['e5', 'w'], ['f5', 'w'], ['d4', 'b'], ['e4', 'b'], ['f4', 'w'], ['g4', 'w'], ['e3', 'b'], ['f3', 'b'], ['g3', 'w'], ['h3', 'w'], ['f2', 'b'], ['h2', 'w'], ['f1', 'b'], ['g1', 'w'], ['h1', 'w']], think: { at: 1.5, sec: 4 },
      steps: [
        { at: 6.7, marks: { d8: 'tri', g2: 'tri', a9: 'sqb', b9: 'sqb', a8: 'sqb', b8: 'sqb', a7: 'sqb', b7: 'sqb', a6: 'sqb', b6: 'sqb', a5: 'sqb', b5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', e2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', e1: 'sqb' }, stagger: 0.02 },
        { at: 7.3, count: { label: '흑 집', n: 27, unit: '집' } },
        { at: 6.7, text: '세모 2개는 공배예요. 흑 집은 <em>27집</em>!' }
      ] },
    { dur: 15.5, head: '생각해 볼까요?', text: '흑 집 30집, 흑이 따낸 돌 3개. <em>흑 점수</em>는?', n: 9, stones: [['f9', 'w'], ['g9', 'b'], ['f8', 'w'], ['g8', 'b'], ['e7', 'w'], ['f7', 'w'], ['g7', 'b'], ['d6', 'w'], ['e6', 'w'], ['f6', 'b'], ['g6', 'b'], ['c5', 'w'], ['d5', 'w'], ['e5', 'b'], ['f5', 'b'], ['c4', 'w'], ['d4', 'b'], ['e4', 'b'], ['c3', 'w'], ['d3', 'b'], ['c2', 'w'], ['d2', 'b'], ['c1', 'w'], ['d1', 'b']], count: { label: '흑 집', n: 30, unit: '집' }, countAt: 0.8, think: { at: 1.8, sec: 4 },
      steps: [
        { at: 0.5, marks: { h9: 'sqb', j9: 'sqb', h8: 'sqb', j8: 'sqb', h7: 'sqb', j7: 'sqb', h6: 'sqb', j6: 'sqb', g5: 'sqb', h5: 'sqb', j5: 'sqb', f4: 'sqb', g4: 'sqb', h4: 'sqb', j4: 'sqb', e3: 'sqb', f3: 'sqb', g3: 'sqb', h3: 'sqb', j3: 'sqb', e2: 'sqb', f2: 'sqb', g2: 'sqb', h2: 'sqb', j2: 'sqb', e1: 'sqb', f1: 'sqb', g1: 'sqb', h1: 'sqb', j1: 'sqb' }, stagger: 0.02 },
        { at: 8.5, count: { label: '흑 30 + 3 =', n: 33, unit: '집' } },
        { at: 8.5, text: '집 + 따낸 돌이니까 <em>33집</em>이에요.' }
      ] },

    /* ===== 3. 덤 ===== */
    { dur: 4, card: { k: '3. 덤', t: '백에게 6.5집', s: '먼저 두는 흑이 조금 유리하니까요' } },
    { dur: 17.5, head: '덤', text: '흑이 먼저 둬서 유리하니까, 백에게 <em>덤</em>을 줘요.', n: 9, stones: [['e9', 'b'], ['f9', 'w'], ['e8', 'b'], ['f8', 'w'], ['e7', 'b'], ['f7', 'w'], ['e6', 'b'], ['f6', 'w'], ['e5', 'b'], ['f5', 'w'], ['e4', 'b'], ['f4', 'w'], ['e3', 'b'], ['f3', 'w'], ['e2', 'b'], ['f2', 'w'], ['e1', 'b'], ['f1', 'w']], count: { label: '흑', n: 36, unit: '집' }, count2: { label: '백', n: 27, unit: '집' }, countAt: 0.3, count2At: 0.3,
      steps: [
        { at: 0, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', a5: 'sqb', b5: 'sqb', c5: 'sqb', d5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', d4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', g9: 'sqw', h9: 'sqw', j9: 'sqw', g8: 'sqw', h8: 'sqw', j8: 'sqw', g7: 'sqw', h7: 'sqw', j7: 'sqw', g6: 'sqw', h6: 'sqw', j6: 'sqw', g5: 'sqw', h5: 'sqw', j5: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' } },
        { at: 8.2, text: '덤은 보통 <em>6.5집</em>이에요(대회마다 다를 수 있어요).' },
        { at: 10.7, count2: { label: '백 27 + 6.5 =', n: 33.5, unit: '집' } }
      ] },
    { dur: 14.5, head: '덤이 승부를 바꿔요', text: '흑 29집, 백 25집. 덤을 더하면?', n: 9, stones: [['f7', 'b'], ['g7', 'b'], ['h7', 'b'], ['j7', 'b'], ['e6', 'b'], ['f6', 'b'], ['g6', 'w'], ['h6', 'w'], ['j6', 'w'], ['c5', 'b'], ['d5', 'b'], ['e5', 'b'], ['f5', 'w'], ['g5', 'w'], ['a4', 'b'], ['b4', 'b'], ['c4', 'b'], ['d4', 'w'], ['e4', 'w'], ['f4', 'w'], ['a3', 'w'], ['c3', 'w'], ['d3', 'w'], ['a2', 'w'], ['b2', 'w'], ['c2', 'w']], count: { label: '흑', n: 29, unit: '집' }, count2: { label: '백', n: 25, unit: '집' }, countAt: 0.6, count2At: 0.6,
      steps: [
        { at: 0.3, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', e9: 'sqb', f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', e8: 'sqb', f8: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', a7: 'sqb', b7: 'sqb', c7: 'sqb', d7: 'sqb', e7: 'sqb', a6: 'sqb', b6: 'sqb', c6: 'sqb', d6: 'sqb', a5: 'sqb', b5: 'sqb', h5: 'sqw', j5: 'sqw', g4: 'sqw', h4: 'sqw', j4: 'sqw', e3: 'sqw', f3: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw', b3: 'tri' }, stagger: 0.02 },
        { at: 5.5, count2: { label: '백 25 + 6.5 =', n: 31.5, unit: '집' } },
        { at: 7, text: '백 31.5집! <em>백이 2.5집</em> 이겨요.' }
      ] },
    { dur: 16.5, head: '자주 하는 실수', text: '“흑 30 + 6.5!” 맞을까요?', n: 9, stones: [['a7', 'b'], ['b7', 'b'], ['a6', 'w'], ['b6', 'b'], ['c6', 'b'], ['d6', 'b'], ['e6', 'b'], ['a5', 'w'], ['b5', 'w'], ['d5', 'w'], ['e5', 'b'], ['f5', 'b'], ['g5', 'b'], ['h5', 'b'], ['b4', 'w'], ['c4', 'w'], ['d4', 'w'], ['e4', 'w'], ['g4', 'w'], ['h4', 'b'], ['j4', 'b'], ['e3', 'w'], ['f3', 'w'], ['g3', 'w'], ['h3', 'w'], ['j3', 'w']], count: { label: '흑 30 + 6.5 =', n: 36.5, unit: '집', red: true }, count2: { label: '백', n: 23, unit: '집' }, countAt: 0.8, count2At: 0.8,
      steps: [
        { at: 0.3, marks: { a9: 'sqb', b9: 'sqb', c9: 'sqb', d9: 'sqb', e9: 'sqb', f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', a8: 'sqb', b8: 'sqb', c8: 'sqb', d8: 'sqb', e8: 'sqb', f8: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', c7: 'sqb', d7: 'sqb', e7: 'sqb', f7: 'sqb', g7: 'sqb', h7: 'sqb', j7: 'sqb', f6: 'sqb', g6: 'sqb', h6: 'sqb', j6: 'sqb', j5: 'sqb', a4: 'sqw', a3: 'sqw', b3: 'sqw', c3: 'sqw', d3: 'sqw', a2: 'sqw', b2: 'sqw', c2: 'sqw', d2: 'sqw', e2: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw', c5: 'tri', f4: 'tri' }, stagger: 0.02 },
        { at: 6.5, count: { label: '흑', n: 30, unit: '집' } },
        { at: 7.1, count2: { label: '백 23 + 6.5 =', n: 29.5, unit: '집' } },
        { at: 6.5, text: '덤은 나중에 두는 <em>백</em>에게 더해요. <em>흑이 0.5집</em> 이겨요.' }
      ] },
    { dur: 16.5, head: '생각해 볼까요?', text: '흑 30집, 백 24집. 누가 이길까요?', n: 9, stones: [['f8', 'w'], ['g8', 'w'], ['h8', 'w'], ['e7', 'w'], ['f7', 'w'], ['h7', 'w'], ['j7', 'w'], ['d6', 'w'], ['e6', 'w'], ['f6', 'b'], ['g6', 'b'], ['h6', 'b'], ['j6', 'b'], ['c5', 'w'], ['d5', 'w'], ['e5', 'b'], ['f5', 'b'], ['a4', 'w'], ['b4', 'w'], ['c4', 'w'], ['d4', 'b'], ['e4', 'b'], ['a3', 'b'], ['b3', 'b'], ['c3', 'b'], ['d3', 'b']], count: { label: '흑', n: 30, unit: '집' }, count2: { label: '백', n: 24, unit: '집' }, countAt: 0.6, count2At: 0.6, think: { at: 1.5, sec: 4 },
      steps: [
        { at: 0.3, marks: { g5: 'sqb', h5: 'sqb', j5: 'sqb', f4: 'sqb', g4: 'sqb', h4: 'sqb', j4: 'sqb', e3: 'sqb', f3: 'sqb', g3: 'sqb', h3: 'sqb', j3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', e2: 'sqb', f2: 'sqb', g2: 'sqb', h2: 'sqb', j2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', e1: 'sqb', f1: 'sqb', g1: 'sqb', h1: 'sqb', j1: 'sqb', a9: 'sqw', b9: 'sqw', c9: 'sqw', d9: 'sqw', e9: 'sqw', f9: 'sqw', g9: 'sqw', h9: 'sqw', j9: 'sqw', a8: 'sqw', b8: 'sqw', c8: 'sqw', d8: 'sqw', e8: 'sqw', j8: 'sqw', a7: 'sqw', b7: 'sqw', c7: 'sqw', d7: 'sqw', a6: 'sqw', b6: 'sqw', c6: 'sqw', a5: 'sqw', b5: 'sqw', g7: 'tri' }, stagger: 0.02 },
        { at: 7.2, count2: { label: '백 24 + 6.5 =', n: 30.5, unit: '집' } },
        { at: 7.2, text: '<em>백이 0.5집</em> 이겨요. 0.5가 있어 비기지 않아요.' }
      ] },
    { dur: 15.5, head: '생각해 볼까요?', text: '흑과 백이 똑같이 27집이에요. 비길까요?', n: 9, stones: [['a7', 'w'], ['b7', 'w'], ['c7', 'w'], ['d7', 'w'], ['a6', 'b'], ['b6', 'b'], ['c6', 'b'], ['d6', 'w'], ['e6', 'w'], ['c5', 'b'], ['d5', 'b'], ['e5', 'w'], ['f5', 'w'], ['g5', 'w'], ['h5', 'w'], ['j5', 'w'], ['d4', 'b'], ['e4', 'b'], ['f4', 'w'], ['g4', 'w'], ['j4', 'w'], ['e3', 'b'], ['f3', 'b'], ['g3', 'b'], ['h3', 'b'], ['j3', 'b']], count: { label: '흑', n: 27, unit: '집' }, count2: { label: '백', n: 27, unit: '집' }, countAt: 0.6, count2At: 0.6, think: { at: 1.5, sec: 4 },
      steps: [
        { at: 0.3, marks: { a5: 'sqb', b5: 'sqb', a4: 'sqb', b4: 'sqb', c4: 'sqb', a3: 'sqb', b3: 'sqb', c3: 'sqb', d3: 'sqb', a2: 'sqb', b2: 'sqb', c2: 'sqb', d2: 'sqb', e2: 'sqb', f2: 'sqb', g2: 'sqb', h2: 'sqb', j2: 'sqb', a1: 'sqb', b1: 'sqb', c1: 'sqb', d1: 'sqb', e1: 'sqb', f1: 'sqb', g1: 'sqb', h1: 'sqb', j1: 'sqb', a9: 'sqw', b9: 'sqw', c9: 'sqw', d9: 'sqw', e9: 'sqw', f9: 'sqw', g9: 'sqw', h9: 'sqw', j9: 'sqw', a8: 'sqw', b8: 'sqw', c8: 'sqw', d8: 'sqw', e8: 'sqw', f8: 'sqw', g8: 'sqw', h8: 'sqw', j8: 'sqw', e7: 'sqw', f7: 'sqw', g7: 'sqw', h7: 'sqw', j7: 'sqw', f6: 'sqw', g6: 'sqw', h6: 'sqw', j6: 'sqw', h4: 'tri' }, stagger: 0.02 },
        { at: 7.5, count2: { label: '백 27 + 6.5 =', n: 33.5, unit: '집' } },
        { at: 7.5, text: '아니요! 덤 때문에 <em>백이 6.5집</em> 이겨요.' }
      ] },

    /* ===== 4. 대국 예절 ===== */
    { dur: 4, card: { k: '4. 대국 예절', t: '함께 즐겁게', s: '바둑은 인사로 시작해 인사로 끝나요' } },
    { dur: 16, head: '인사와 돌 잡기', text: '“잘 부탁합니다.” 바둑은 <em>인사</em>로 시작해요.', n: 9,
      steps: [
        { at: 8, put: ['c3', 'b'] },
        { at: 7.7, text: '돌은 <em>집게손가락과 가운뎃손가락</em> 사이에 끼워요.' }
      ] },
    { dur: 15, head: '끝나면 함께 정리', text: '이겨도 져도 “잘 두었습니다.” 인사해요.', n: 9, stones: [['c3', 'b'], ['g7', 'w'], ['g3', 'b'], ['c7', 'w'], ['e3', 'b'], ['e7', 'w'], ['d5', 'b'], ['f5', 'w']],
      steps: [
        { at: 7.5, text: '그리고 <em>함께</em> 돌을 통에 담아 정리해요.' },
        { at: 8.1, remove: ['c3'] },
        { at: 8.6, remove: ['g7'] },
        { at: 9.1, remove: ['g3'] },
        { at: 9.6, remove: ['c7'] },
        { at: 10.1, remove: ['e3'] },
        { at: 10.6, remove: ['e7'] },
        { at: 11.1, remove: ['d5'] },
        { at: 11.6, remove: ['f5'] }
      ] },
    { dur: 16, head: '자주 하는 실수', text: '흑이 돌을 놓고 다시 옮겼어요.', n: 9, stones: [['c3', 'b'], ['g7', 'w'], ['g3', 'b'], ['c7', 'w'], ['e3', 'b'], ['e7', 'w']],
      steps: [
        { at: 0.6, put: ['d5', 'b'] },
        { at: 2.4, remove: ['d5'] },
        { at: 2.6, put: ['e4', 'b'] },
        { at: 3.4, addMarks: { e4: 'x' } },
        { at: 3.4, label: ['e4', '안 돼요!'] },
        { at: 6, text: '한 번 놓은 돌은 <em>물리지 않아요</em>. 놓기 전에 잘 생각해요.' },
        { at: 8, label: null },
        { at: 8, unmark: ['e4'] },
        { at: 8, remove: ['e4'] },
        { at: 8.4, put: ['d5', 'b'] },
        { at: 8.8, addMarks: { d5: 'ok' } }
      ] },
    { dur: 15, head: '생각해 볼까요?', text: '상대가 오래 생각해요. 나는 어떻게 할까요?', n: 9, stones: [['c3', 'b'], ['g7', 'w'], ['g3', 'b'], ['c7', 'w'], ['e3', 'b'], ['e7', 'w'], ['d5', 'b']], think: { at: 1.5, sec: 4 },
      steps: [
        { at: 7.7, text: '돌을 짤그락거리지 않고 <em>조용히 기다려요</em>.' }
      ] },
    { dur: 14, head: '생각해 볼까요?', text: '대국에서 졌어요. 어떻게 할까요?', n: 9, stones: [['c3', 'b'], ['g7', 'w'], ['g3', 'b'], ['c7', 'w'], ['e3', 'b'], ['e7', 'w'], ['d5', 'b'], ['f5', 'w']], think: { at: 1.5, sec: 4 },
      steps: [
        { at: 6.2, text: '“잘 두었습니다.” 인사하고 <em>함께 정리</em>해요.' },
        { at: 7.7, remove: ['c3'] },
        { at: 8.2, remove: ['g7'] },
        { at: 8.7, remove: ['g3'] },
        { at: 9.2, remove: ['c7'] },
        { at: 9.7, remove: ['e3'] },
        { at: 10.2, remove: ['e7'] },
        { at: 10.7, remove: ['d5'] },
        { at: 11.2, remove: ['f5'] }
      ] },

    /* ===== 정리 퀴즈 ===== */
    { dur: 13, head: '정리 퀴즈 1', text: '흑 울타리 안은 흑 집 몇 개일까요?', n: 9, stones: [['f1', 'b'], ['f2', 'b'], ['f3', 'b'], ['g4', 'b'], ['j4', 'b']], think: { at: 1.5, sec: 4 },
      steps: [
        { at: 6.7, ring: ['h4'] },
        { at: 6.7, addMarks: { h4: 'x' } },
        { at: 6.7, text: '틈이 있어서 <em>아직 집이 아니에요</em>.' }
      ] },
    { dur: 14.5, head: '정리 퀴즈 2', text: '공배는 몇 개이고, <em>백 집</em>은 몇 집일까요?', n: 9, stones: [['e9', 'b'], ['f9', 'b'], ['g9', 'w'], ['e8', 'b'], ['f8', 'w'], ['g8', 'w'], ['e7', 'b'], ['g7', 'w'], ['e6', 'b'], ['f6', 'w'], ['g6', 'w'], ['e5', 'b'], ['g5', 'w'], ['d4', 'b'], ['e4', 'b'], ['f4', 'w'], ['g4', 'w'], ['c3', 'b'], ['d3', 'b'], ['e3', 'w'], ['f3', 'w'], ['c2', 'b'], ['d2', 'w'], ['e2', 'w'], ['c1', 'b'], ['d1', 'w']], think: { at: 1.5, sec: 4 }, count2At: 8.7,
      steps: [
        { at: 7.5, marks: { f7: 'tri', f5: 'tri' } },
        { at: 7.5, count: { label: '공배', n: 2, unit: '개' } },
        { at: 8.1, addMarks: { h9: 'sqw', j9: 'sqw', h8: 'sqw', j8: 'sqw', h7: 'sqw', j7: 'sqw', h6: 'sqw', j6: 'sqw', h5: 'sqw', j5: 'sqw', h4: 'sqw', j4: 'sqw', g3: 'sqw', h3: 'sqw', j3: 'sqw', f2: 'sqw', g2: 'sqw', h2: 'sqw', j2: 'sqw', e1: 'sqw', f1: 'sqw', g1: 'sqw', h1: 'sqw', j1: 'sqw' }, stagger: 0.02 },
        { at: 8.7, count2: { label: '백 집', n: 24, unit: '집' } },
        { at: 7.5, text: '공배 2개는 빼요. 백 집은 <em>24집</em>!' }
      ] },
    { dur: 19, head: '정리 퀴즈 3', text: '따낸 돌은 흑 2개, 백 1개. 덤까지 세면 누가 이길까요?', n: 9, stones: [['c9', 'w'], ['d9', 'w'], ['e9', 'b'], ['c8', 'w'], ['d8', 'b'], ['e8', 'b'], ['c7', 'w'], ['d7', 'w'], ['e7', 'b'], ['d6', 'w'], ['e6', 'b'], ['d5', 'w'], ['e5', 'b'], ['d4', 'w'], ['e4', 'b'], ['d3', 'w'], ['e3', 'b'], ['f3', 'b'], ['d2', 'w'], ['e2', 'w'], ['f2', 'b'], ['e1', 'w'], ['f1', 'b']], count: { label: '흑 집', n: 33, unit: '집' }, count2: { label: '백 집', n: 25, unit: '집' }, countAt: 0.6, count2At: 0.6, think: { at: 2.5, sec: 4 },
      steps: [
        { at: 0.3, marks: { f9: 'sqb', g9: 'sqb', h9: 'sqb', j9: 'sqb', f8: 'sqb', g8: 'sqb', h8: 'sqb', j8: 'sqb', f7: 'sqb', g7: 'sqb', h7: 'sqb', j7: 'sqb', f6: 'sqb', g6: 'sqb', h6: 'sqb', j6: 'sqb', f5: 'sqb', g5: 'sqb', h5: 'sqb', j5: 'sqb', f4: 'sqb', g4: 'sqb', h4: 'sqb', j4: 'sqb', g3: 'sqb', h3: 'sqb', j3: 'sqb', g2: 'sqb', h2: 'sqb', j2: 'sqb', g1: 'sqb', h1: 'sqb', j1: 'sqb', a9: 'sqw', b9: 'sqw', a8: 'sqw', b8: 'sqw', a7: 'sqw', b7: 'sqw', a6: 'sqw', b6: 'sqw', c6: 'sqw', a5: 'sqw', b5: 'sqw', c5: 'sqw', a4: 'sqw', b4: 'sqw', c4: 'sqw', a3: 'sqw', b3: 'sqw', c3: 'sqw', a2: 'sqw', b2: 'sqw', c2: 'sqw', a1: 'sqw', b1: 'sqw', c1: 'sqw', d1: 'sqw' }, stagger: 0.02 },
        { at: 10, count: { label: '흑 33 + 2 =', n: 35, unit: '집' } },
        { at: 10.6, count2: { label: '백 25 + 1 + 6.5 =', n: 32.5, unit: '집' } },
        { at: 10, text: '흑 35집, 백 32.5집. <em>흑이 2.5집</em> 이겨요.' }
      ] },
    { dur: 13, card: { k: '오늘 배운 것', t: '집 세기와 덤', itemAt: 1, gap: 1.8, items: ['집은 <em>귀 → 변 → 중앙</em>, 틈 없는 울타리로', '<em>공배</em>는 빼고, <em>따낸 돌</em>은 더해요.', '백에게 <em>덤 6.5집</em>, 비기는 일은 없어요.', '<em>인사</em>하고, <em>물리지 않고</em>, <em>함께 정리</em>!'] } },
    { dur: 6, card: { k: '직접 해 봐요', t: '바둑 학습관 6마당', s: '9줄 판 대국까지 해 보고<br>바둑 학습관 수료증에 도전해요!' } }
  ]
};
