/* 바둑 개념 돋보기 6편 — 수상전과 끝내기 (바둑 학습관 5마당) · 긴 판
   수상전: 맞닿은 두 덩어리가 누가 먼저 상대 활로를 모두 막는지 겨룸. 함께 쓰는 활로는 0~1개만(학습관과 같게).
   국면 E1·E2·E4·E5·E6·E7·E8은 학습관 m5.js의 raceT 예시, Y2·Y2b·Y4는 yoseGen 예시(씨앗 23·29·53)와 같은 판.
   흑 활로는 파란 점, 백 활로는 빨간 점, 함께 쓰는 활로는 초록 테. 모든 수상전 결과는 판 위에서 끝까지 두어 보임. */
var SQ = [['b1', 'b'], ['b2', 'b'], ['b3', 'b'], ['c1', 'w'], ['c2', 'w'], ['c3', 'w'], ['b4', 'w'], ['a4', 'w'], ['c4', 'b'], ['d3', 'b'], ['d4', 'b'], ['c5', 'b']];
var WALL = [['a3', 'b'], ['c3', 'b'], ['c2', 'b'], ['c1', 'b'], ['b4', 'w'], ['c4', 'w'], ['d4', 'w'], ['d3', 'w'], ['d2', 'w'], ['d1', 'w']];
/* 흑 c1~c3 · 백 d1~d3 (흑 3 · 백 2) */
var E1 = [['a4', 'w'], ['b4', 'w'], ['c4', 'w'], ['d4', 'b'], ['e4', 'b'], ['f4', 'b'], ['a3', 'w'], ['c3', 'b'], ['d3', 'w'], ['e3', 'b'], ['f3', 'b'], ['a2', 'w'], ['c2', 'b'], ['d2', 'w'], ['f2', 'b'], ['a1', 'w'], ['c1', 'b'], ['d1', 'w'], ['f1', 'b']];
/* 위 가장자리: 흑 d7·d6 · 백 e7·e6 (2 · 2) */
var E2 = [['b7', 'w'], ['d7', 'b'], ['e7', 'w'], ['g7', 'b'], ['b6', 'w'], ['d6', 'b'], ['e6', 'w'], ['g6', 'b'], ['b5', 'w'], ['c5', 'w'], ['d5', 'w'], ['e5', 'b'], ['f5', 'b'], ['g5', 'b']];
/* 9줄: 흑 e1~e3 · 백 f1~f3 (2 · 3) */
var E4 = [['c4', 'w'], ['d4', 'w'], ['e4', 'w'], ['f4', 'b'], ['g4', 'b'], ['h4', 'b'], ['c3', 'w'], ['d3', 'w'], ['e3', 'b'], ['f3', 'w'], ['h3', 'b'], ['c2', 'w'], ['e2', 'b'], ['f2', 'w'], ['h2', 'b'], ['c1', 'w'], ['e1', 'b'], ['f1', 'w'], ['h1', 'b']];
/* 함께 쓰는 활로 d1: 흑 c1·c2(바깥 b1·b2) · 백 d2·e2·e1(바깥 f1·f2) */
var E5 = [['a3', 'w'], ['b3', 'w'], ['c3', 'w'], ['d3', 'b'], ['e3', 'b'], ['f3', 'b'], ['g3', 'b'], ['a2', 'w'], ['c2', 'b'], ['d2', 'w'], ['e2', 'w'], ['g2', 'b'], ['a1', 'w'], ['c1', 'b'], ['e1', 'w'], ['g1', 'b']];
/* 9줄 왼쪽: 흑 a6~c6 · 백 b5·c5·a4·b4, 함께 쓰는 활로 a5 */
var E6 = [['a8', 'w'], ['b8', 'w'], ['c8', 'w'], ['d8', 'w'], ['c7', 'w'], ['d7', 'w'], ['a6', 'b'], ['b6', 'b'], ['c6', 'b'], ['d6', 'w'], ['b5', 'w'], ['c5', 'w'], ['d5', 'b'], ['a4', 'w'], ['b4', 'w'], ['c4', 'b'], ['d4', 'b'], ['c3', 'b'], ['d3', 'b'], ['a2', 'b'], ['b2', 'b'], ['c2', 'b'], ['d2', 'b']];
/* 9줄 위: 흑 e7~e9 · 백 d7~d9 (3 · 2) */
var E7 = [['b9', 'b'], ['d9', 'w'], ['e9', 'b'], ['g9', 'w'], ['b8', 'b'], ['d8', 'w'], ['e8', 'b'], ['g8', 'w'], ['b7', 'b'], ['c7', 'b'], ['d7', 'w'], ['e7', 'b'], ['g7', 'w'], ['b6', 'b'], ['c6', 'b'], ['d6', 'b'], ['e6', 'w'], ['f6', 'w'], ['g6', 'w']];
/* 9줄: 흑 g1~g3 · 백 f2·f3·e2·e1, 함께 쓰는 활로 f1 (바깥 3 · 3) */
var E8 = [['c4', 'b'], ['d4', 'b'], ['e4', 'b'], ['f4', 'b'], ['g4', 'w'], ['h4', 'w'], ['j4', 'w'], ['c3', 'b'], ['d3', 'b'], ['f3', 'w'], ['g3', 'b'], ['j3', 'w'], ['c2', 'b'], ['e2', 'w'], ['f2', 'w'], ['g2', 'b'], ['j2', 'w'], ['c1', 'b'], ['e1', 'w'], ['g1', 'b'], ['j1', 'w']];
/* 돌 수 실수: 흑 b1·b2·c1·c2(4점, 활로 2) · 백 d1·d2(2점, 활로 3) */
var ST = [['a3', 'w'], ['b3', 'w'], ['c3', 'w'], ['b2', 'b'], ['c2', 'b'], ['b1', 'b'], ['c1', 'b'], ['d2', 'w'], ['d1', 'w'], ['d4', 'b'], ['e4', 'b'], ['e3', 'b'], ['f3', 'b'], ['f2', 'b'], ['f1', 'b']];
/* 끝내기: 가 c7(흑 3집) · 나 c5(공배) */
var Y2 = [['d7', 'w'], ['b6', 'b'], ['c6', 'b'], ['d6', 'w'], ['a5', 'b'], ['b5', 'b'], ['d5', 'w'], ['c4', 'b'], ['d4', 'w'], ['c3', 'b'], ['d3', 'w'], ['c2', 'b'], ['d2', 'w'], ['c1', 'b'], ['d1', 'w']];
/* 가 c7(흑 1집) · 나 c4(흑 2집) · 다 d1(공배) */
var Y2b = [['a7', 'b'], ['d7', 'w'], ['b6', 'b'], ['c6', 'b'], ['d6', 'w'], ['a5', 'b'], ['c5', 'b'], ['d5', 'w'], ['a4', 'b'], ['d4', 'w'], ['b3', 'b'], ['c3', 'b'], ['d3', 'w'], ['c2', 'b'], ['d2', 'w'], ['c1', 'b'], ['e1', 'w']];
/* 가 c7(흑 2집 늘어남) · 나 f1(백 1집 생김) */
var Y4 = [['d7', 'w'], ['a6', 'b'], ['b6', 'b'], ['c6', 'b'], ['d6', 'w'], ['c5', 'b'], ['d5', 'w'], ['d4', 'b'], ['e4', 'w'], ['d3', 'b'], ['e3', 'w'], ['e2', 'b'], ['f2', 'w'], ['g2', 'w'], ['e1', 'b']];
/* 상대 집 막기(m5 Y3, 씨앗 37): 가 e6 — 백이 두면 백 2집(f6·e5), 흑이 먼저 두면 공배 */
var Y3 = [['d7', 'b'], ['e7', 'w'], ['f7', 'w'], ['d6', 'b'], ['g6', 'w'], ['c5', 'b'], ['d5', 'w'], ['f5', 'w'], ['b4', 'b'], ['d4', 'w'], ['e4', 'w'], ['c3', 'b'], ['d3', 'w'], ['c2', 'b'], ['d2', 'w'], ['c1', 'b'], ['d1', 'w']];
/* m5 Y3b(씨앗 41): 가 d5(백 1집) · 나 e2(백 2집: e3·f2) · 다 d7(공배) */
var Y3b = [['c7', 'b'], ['e7', 'w'], ['d6', 'b'], ['e6', 'w'], ['c5', 'b'], ['f5', 'w'], ['c4', 'b'], ['d4', 'w'], ['e4', 'w'], ['c3', 'b'], ['d3', 'w'], ['f3', 'w'], ['d2', 'b'], ['g2', 'w'], ['d1', 'b'], ['e1', 'w'], ['f1', 'w']];
/* 선수 끝내기(m5 S1): 흑 c4 → 백 b4 단수 → 백 b3으로 이음 */
var S1 = [['a5', 'b'], ['b5', 'b'], ['c5', 'b'], ['d5', 'b'], ['e5', 'b'], ['f5', 'b'], ['g5', 'b'], ['a4', 'b'], ['b4', 'w'], ['d4', 'w'], ['e4', 'w'], ['f4', 'w'], ['g4', 'w'], ['a3', 'w'], ['c3', 'w']];
/* m5 S2: 흑이 별 d4에 둔 뒤 — 백 d5 단수, 백은 e5로 이음 */
var S2 = [['c7', 'b'], ['d7', 'b'], ['e7', 'w'], ['c6', 'b'], ['d6', 'b'], ['e6', 'w'], ['c5', 'b'], ['d5', 'w'], ['c4', 'b'], ['d4', 'b'], ['e4', 'w'], ['c3', 'b'], ['d3', 'w'], ['c2', 'b'], ['d2', 'w'], ['c1', 'b'], ['d1', 'w']];
var GRN = '#16A34A';
window.EP = {
  no: 6, title: '수상전과 끝내기',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 6편', t: '수상전과 끝내기', s: '활로 세기 경주, 그리고 마무리<br>바둑 학습관 5마당' } },

    { dur: 10, card: { k: '오늘 배울 것', t: '수상전과 끝내기', itemAt: 1, gap: 2,
      items: ['맞닿은 두 덩어리의 활로 경주, <em>수상전</em>', '활로 세어 견주기, <em>바깥 활로</em>부터 막기', '경계를 마무리하는 <em>끝내기</em>와 <em>선수</em>'] } },

    /* ===== 1. 수상전 ===== */
    { dur: 4, card: { k: '1. 수상전', t: '수상전이란?', s: '누가 먼저 상대 활로를 모두 막을까요?' } },

    { dur: 19, head: '수상전', text: '흑과 백 덩어리가 맞닿아 있어요. 둘 다 집이 없어요.',
      stones: SQ,
      steps: [{ at: 1.4, ring: ['b1', 'b2', 'b3'], ringColor: '#2563EB' }, { at: 3.6, ring: ['b1', 'b2', 'b3', 'c1', 'c2', 'c3'] },
        { at: 9.0, text: '먼저 상대 활로를 모두 막는 쪽이 이겨요. 이것이 <em>수상전</em>!' }] },

    { dur: 15, head: '활로 세기 경주', text: '흑부터 번갈아 상대 활로를 막아요.',
      stones: E1, count: 'libs', countAt: .3, countLabel: '흑 활로', count2: 'libs2', count2At: .3, count2Label: '백 활로',
      steps: [{ at: 0, libs: ['b3', 'b2', 'b1'], of: 'c1', libs2: ['e2', 'e1'], of2: 'd2' },
        { at: 1.6, put: ['e2', 'b'], unlib: ['e2'] },
        { at: 3.2, put: ['b3', 'w'], unlib: ['b3'] },
        { at: 4.8, put: ['e1', 'b'], unlib: ['e1'] }, { at: 5.5, cap: ['d1', 'd2', 'd3'] },
        { at: 5.5, count2: { label: '흑이 따낸 돌', n: 3 }, count: null, libs: [], libs2: [] },
        { at: 6.9, text: '흑이 먼저 백의 활로를 모두 막아 <em>따냈어요</em>!' }] },

    { dur: 17, head: '자주 하는 실수', text: '흑이 자기 활로를 막으면 어떻게 될까요?',
      stones: SQ, count: 'libs', countAt: .3, countLabel: '흑 활로', count2: 'libs2', count2At: .3, count2Label: '백 활로', redAtOne: true,
      steps: [{ at: 0, libs: ['a1', 'a2', 'a3'], of: 'b2', libs2: ['d1', 'd2'], of2: 'c2' },
        { at: 1.4, put: ['a1', 'b'], unlib: ['a1'] }, { at: 2.2, marks: { a1: 'x' } },
        { at: 3.6, put: ['a3', 'w'], unlib: ['a3'] },
        { at: 5.0, put: ['d1', 'b'], unlib: ['d1'] },
        { at: 6.4, put: ['a2', 'w'], unlib: ['a2'] }, { at: 7.1, cap: ['a1', 'b1', 'b2', 'b3'] },
        { at: 7.1, count: { label: '백이 따낸 돌', n: 4, red: true }, count2: null, libs: [], libs2: [] },
        { at: 7.2, text: '흑이 졌어요. 내 활로 말고 <em>상대 활로</em>를 막아야 해요.' }] },

    { dur: 15, head: '생각해 볼까요?', text: '흑 차례예요. 어디를 막을까요?',
      stones: E2, think: { at: 1.5, sec: 4 },
      steps: [{ at: 5.8, libs2: ['f7', 'f6'], of2: 'e6' }, { at: 6.2, marks: { f7: 'ok', f6: 'ok' } },
        { at: 7.1, text: '백 덩어리의 활로예요. 흑 활로는 막지 마요.' },
        { at: 8.4, addMarks: { c7: 'x', c6: 'x' } }] },

    { dur: 14, head: '생각해 볼까요?', text: '수상전을 하는 두 덩어리를 찾아봐요.',
      n: 9, stones: E7, think: { at: 1.5, sec: 4 },
      steps: [{ at: 5.8, ring: ['e9', 'e8', 'e7', 'd9', 'd8', 'd7'] },
        { at: 6.6, text: '맞닿은 흑 3점과 백 3점이에요.' },
        { at: 8, libs: ['f9', 'f8', 'f7'], of: 'e9', libs2: ['c9', 'c8'], of2: 'd8', stagger: .3 }] },

    /* ===== 2. 활로 세어 견주기 ===== */
    { dur: 4, card: { k: '2. 활로 세어 견주기', t: '활로 세어 견주기', s: '두 덩어리의 활로를 따로따로 세어요.' } },

    { dur: 18, head: '활로 세어 견주기', text: '두 덩어리의 활로를 따로 세어요.',
      stones: SQ, count: 'libs', countAt: .8, countLabel: '흑 활로', count2: 'libs2', count2At: 2.4, count2Label: '백 활로',
      steps: [{ at: .8, libs: ['a1', 'a2', 'a3'], of: 'b2', stagger: .4 }, { at: 2.4, libs2: ['d1', 'd2'], of2: 'c2', stagger: .4 },
        { at: 6.3, text: '흑 <em>3개</em>, 백 <em>2개</em>. 백부터 둬요.' },
        { at: 7.2, put: ['a1', 'w'], unlib: ['a1'] },
        { at: 8.6, put: ['d1', 'b'], unlib: ['d1'] },
        { at: 10, put: ['a2', 'w'], unlib: ['a2'] },
        { at: 11.4, put: ['d2', 'b'], unlib: ['d2'] }, { at: 12.1, cap: ['c1', 'c2', 'c3'] },
        { at: 12.1, count2: { label: '흑이 따낸 돌', n: 3 }, count: null, libs: [], libs2: [] },
        { at: 12.7, text: '활로가 <em>많은</em> 흑이 이겼어요.' }] },

    { dur: 16, head: '활로가 같으면', text: '흑 2개, 백 2개로 같아요. 흑이 먼저 둬요.',
      stones: E2, count: 'libs', countAt: .3, countLabel: '흑 활로', count2: 'libs2', count2At: .3, count2Label: '백 활로',
      steps: [{ at: 0, libs: ['c7', 'c6'], of: 'd7', libs2: ['f7', 'f6'], of2: 'e6' },
        { at: 2.4, put: ['f7', 'b'], unlib: ['f7'] },
        { at: 4.0, put: ['c7', 'w'], unlib: ['c7'] },
        { at: 5.6, put: ['f6', 'b'], unlib: ['f6'] }, { at: 6.3, cap: ['e7', 'e6'] },
        { at: 6.3, count2: { label: '흑이 따낸 돌', n: 2 }, count: null, libs: [], libs2: [] },
        { at: 8, text: '활로가 같으면 <em>먼저 두는 쪽</em>이 이겨요.' }] },

    { dur: 19, head: '자주 하는 실수', text: '돌이 많은 흑이 이길까요?',
      stones: ST, count: { label: '흑돌', n: 4 }, countAt: .8, count2: { label: '백돌', n: 2 }, count2At: .8, countLabel: '흑 활로', count2Label: '백 활로',
      steps: [{ at: .8, ring: ['b1', 'b2', 'c1', 'c2', 'd1', 'd2'] },
        { at: 5.2, ring: null, count: 'libs', count2: 'libs2', libs: ['a1', 'a2'], of: 'b1', libs2: ['d3', 'e2', 'e1'], of2: 'd2', addMarks: { b2: 'x' } },
        { at: 5.2, text: '활로를 세요. 흑 2개, 백 3개예요.' },
        { at: 6.8, put: ['e2', 'b'], unlib: ['e2'] },
        { at: 8.4, put: ['a2', 'w'], unlib: ['a2'] },
        { at: 10, put: ['e1', 'b'], unlib: ['e1'] },
        { at: 11.6, put: ['a1', 'w'], unlib: ['a1'] }, { at: 12.3, cap: ['b1', 'b2', 'c1', 'c2'], unmark: ['b2'] },
        { at: 12.3, count: { label: '백이 따낸 돌', n: 4, red: true }, count2: null, libs: [], libs2: [] },
        { at: 12.2, text: '돌이 많아도 활로가 적은 흑이 졌어요.' }] },

    { dur: 15, head: '생각해 볼까요?', text: '흑이 먼저 둬요. 누가 이길까요?',
      n: 9, stones: E4, think: { at: 1.5, sec: 4 }, count: 'libs', countAt: 5.8, countLabel: '흑 활로', count2: 'libs2', count2At: 5.8, count2Label: '백 활로',
      steps: [{ at: 5.8, libs: ['d2', 'd1'], of: 'e1', libs2: ['g3', 'g2', 'g1'], of2: 'f2' },
        { at: 6.1, text: '흑 2개, 백 3개. 흑이 먼저 둬도 <em>백이 이겨요</em>.' },
        { at: 7.6, put: ['g3', 'b'], unlib: ['g3'] },
        { at: 9.2, put: ['d2', 'w'], unlib: ['d2'] },
        { at: 10.8, put: ['g2', 'b'], unlib: ['g2'] },
        { at: 12.4, put: ['d1', 'w'], unlib: ['d1'] }, { at: 13.1, cap: ['e1', 'e2', 'e3'] },
        { at: 13.1, count: { label: '백이 따낸 돌', n: 3, red: true }, count2: null, libs: [], libs2: [] }] },

    { dur: 14, head: '생각해 볼까요?', text: '이번엔 백이 먼저 둬요. 누가 이길까요?',
      stones: E2, think: { at: 2, sec: 4 }, count: 'libs', countAt: 6.2, countLabel: '흑 활로', count2: 'libs2', count2At: 6.2, count2Label: '백 활로',
      steps: [{ at: 6.2, libs: ['c7', 'c6'], of: 'd7', libs2: ['f7', 'f6'], of2: 'e6' },
        { at: 7, text: '활로가 같으니 먼저 두는 <em>백이 이겨요</em>.' },
        { at: 7.6, put: ['c7', 'w'], unlib: ['c7'] },
        { at: 9.2, put: ['f7', 'b'], unlib: ['f7'] },
        { at: 10.8, put: ['c6', 'w'], unlib: ['c6'] }, { at: 11.5, cap: ['d7', 'd6'] },
        { at: 11.5, count: { label: '백이 따낸 돌', n: 2, red: true }, count2: null, libs: [], libs2: [] }] },

    /* ===== 3. 바깥 활로부터 막기 ===== */
    { dur: 4, card: { k: '3. 바깥 활로부터 막기', t: '바깥 활로부터 막기', s: '함께 쓰는 활로는 맨 나중에!' } },

    { dur: 15, head: '두 가지 활로', text: '한 덩어리만 쓰는 활로는 <em>바깥 활로</em>예요.',
      stones: E5, count: 'libs', countAt: 1, countLabel: '흑 활로', count2: 'libs2', count2At: 2.2, count2Label: '백 활로',
      steps: [{ at: 1, libs: ['b2', 'b1'], stagger: .4 }, { at: 2.2, libs2: ['f2', 'f1'], stagger: .4 },
        { at: 7.0, ring: ['d1'], ringColor: GRN, libs: ['b2', 'b1', 'd1'], of: 'c1', libs2: ['f2', 'f1', 'd1'], of2: 'd2' },
        { at: 7.0, text: '가운데 점은 <em>함께 쓰는 활로</em>. 양쪽에 다 세요.' }] },

    { dur: 19, head: '자주 하는 실수', text: '함께 쓰는 활로부터 막으면?',
      stones: E5, count: 'libs', countAt: .3, countLabel: '흑 활로', count2: 'libs2', count2At: .3, count2Label: '백 활로', redAtOne: true,
      steps: [{ at: 0, libs: ['b2', 'b1', 'd1'], of: 'c1', libs2: ['f2', 'f1', 'd1'], of2: 'd2', ring: ['d1'], ringColor: GRN },
        { at: 1.2, put: ['d1', 'b'], unlib: ['d1'], ring: null },
        { at: 5.3, text: '<em>흑 활로도</em> 같이 줄어요.' },
        { at: 6.4, put: ['b2', 'w'], unlib: ['b2'] },
        { at: 8.0, put: ['f2', 'b'], unlib: ['f2'] },
        { at: 9.6, put: ['b1', 'w'], unlib: ['b1'] }, { at: 10.3, cap: ['c1', 'c2', 'd1'] },
        { at: 10.3, count: { label: '백이 따낸 돌', n: 3, red: true }, count2: null, libs: [], libs2: [], marks: { d1: 'x' } },
        { at: 11, text: '흑이 졌어요. 함께 쓰는 활로는 <em>나중에</em>!' }] },

    { dur: 18, head: '바깥 활로부터', text: '이번에는 백의 바깥 활로부터 막아요.',
      stones: E5, count: 'libs', countAt: .3, countLabel: '흑 활로', count2: 'libs2', count2At: .3, count2Label: '백 활로', redAtOne: true,
      steps: [{ at: 0, libs: ['b2', 'b1', 'd1'], of: 'c1', libs2: ['f2', 'f1', 'd1'], of2: 'd2', ring: ['d1'], ringColor: GRN },
        { at: 1.4, put: ['f2', 'b'], unlib: ['f2'] },
        { at: 3.0, put: ['b2', 'w'], unlib: ['b2'] },
        { at: 4.6, put: ['f1', 'b'], unlib: ['f1'] },
        { at: 6.2, put: ['b1', 'w'], unlib: ['b1'] },
        { at: 7.8, put: ['d1', 'b'], unlib: ['d1'], ring: null }, { at: 8.5, cap: ['d2', 'e2', 'e1'] },
        { at: 8.5, count2: { label: '흑이 따낸 돌', n: 3 }, count: null, libs: [], libs2: [] },
        { at: 9.2, text: '함께 쓰는 활로를 맨 나중에 막아 <em>흑이 이겼어요</em>!' }] },

    { dur: 14, head: '생각해 볼까요?', text: '함께 쓰는 활로를 찾아봐요.',
      n: 9, stones: E6, think: { at: 1.5, sec: 4 },
      steps: [{ at: 5.8, libs: ['a7', 'b7', 'a5'], of: 'a6', libs2: ['a5', 'a3', 'b3'], of2: 'b5' },
        { at: 6.2, ring: ['a5'], ringColor: GRN },
        { at: 6.6, text: '흑과 백 두 덩어리에 함께 붙은 점이에요.' }] },

    { dur: 16, head: '생각해 볼까요?', text: '흑 차례예요. 어디부터 막을까요?',
      n: 9, stones: E8, think: { at: 1.5, sec: 4 },
      steps: [{ at: 5.8, libs: ['h3', 'h2', 'h1', 'f1'], of: 'g1', libs2: ['e3', 'd2', 'd1', 'f1'], of2: 'f2', ring: ['f1'], ringColor: GRN },
        { at: 6.3, marks: { e3: 'ok', d2: 'ok', d1: 'ok', f1: 'x' } },
        { at: 6.5, text: '백의 <em>바깥 활로</em> 가운데 하나! 함께 쓰는 활로는 나중!' }] },

    /* ===== 4. 끝내기 ===== */
    { dur: 4, card: { k: '4. 끝내기', t: '끝내기', s: '집의 경계를 마무리해요.' } },

    { dur: 14, head: '울타리의 틈', text: '흑 울타리에 <em>틈</em>이 하나 있어요.',
      stones: WALL,
      steps: [{ at: 1.2, ring: ['b3'], ringColor: '#DC2626' },
        { at: 3, put: ['b3', 'w'], ring: null },
        { at: 4.4, put: ['b2', 'b'] },
        { at: 5.4, marks: { a1: 'sqb', a2: 'sqb', b1: 'sqb' } }, { at: 5.4, count: { label: '흑', n: 3, unit: '집' } },
        { at: 5.9, text: '백이 먼저 들어오면 흑 집이 <em>3집</em>으로 줄어요.' }] },

    { dur: 15, head: '끝내기', text: '이번에는 흑이 먼저 틈을 막아요.',
      stones: WALL,
      steps: [{ at: 1.2, put: ['b3', 'b'] },
        { at: 2.2, marks: { a1: 'sqb', a2: 'sqb', b1: 'sqb', b2: 'sqb' } }, { at: 2.2, count: { label: '흑', n: 4, unit: '집' } },
        { at: 6, text: '흑 집 <em>4집</em>. 경계를 마무리하는 이런 수가 <em>끝내기</em>예요.' }] },

    { dur: 18, head: '집을 늘리는 곳', text: '가와 나, 어디에 두면 흑 집이 늘까요?',
      stones: Y2,
      steps: [{ at: 0, marks: { c7: 'n:가', c5: 'n:나' } },
        { at: 7, put: ['c7', 'b'] },
        { at: 7.8, addMarks: { a7: 'sqb', b7: 'sqb', a6: 'sqb' }, count: { label: '흑', n: 3, unit: '집 늘어나요' } },
        { at: 7.9, text: '가에 두면 흑 집이 <em>3집</em> 늘어요. 나는 공배라서 0집이에요.' }] },

    { dur: 15, head: '자주 하는 실수', text: '흑이 공배인 나에 먼저 두면?',
      stones: Y2,
      steps: [{ at: 0, marks: { c7: 'n:가', c5: 'n:나' } },
        { at: 1.4, put: ['c5', 'b'] }, { at: 2.2, count: { label: '흑', n: 0, unit: '집 늘어나요' } },
        { at: 3.2, put: ['c7', 'w'] },
        { at: 4.2, addMarks: { c5: 'x' } },
        { at: 5.6, text: '공배는 집이 늘지 않아요. 그사이 백이 가를 막았어요.' }] },

    { dur: 16, head: '생각해 볼까요?', text: '흑 집이 가장 많이 늘어나는 곳은?',
      stones: Y2b, think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { c7: 'n:가', c4: 'n:나', d1: 'n:다' } },
        { at: 6, put: ['c4', 'b'] },
        { at: 6.8, addMarks: { b5: 'sqb', b4: 'sqb' }, count: { label: '흑', n: 2, unit: '집 늘어나요' } },
        { at: 6.8, text: '나예요. <em>2집</em> 늘어요. 가는 1집, 다는 공배예요.' }] },

    { dur: 20.5, head: '상대 집 막기', text: '백이 가에 두면 어떻게 될까요?',
      stones: Y3,
      steps: [{ at: 0, marks: { e6: 'n:가' } },
        { at: 1.4, put: ['e6', 'w'] },
        { at: 2.2, addMarks: { f6: 'sqw', e5: 'sqw' }, count: { label: '백', n: 2, unit: '집' } },
        { at: 5.8, text: '백 집이 <em>2집</em> 생겨요.' },
        { at: 10.6, remove: ['e6'], unmark: ['f6', 'e5'], count: null },
        { at: 11.0, put: ['e6', 'b'] },
        { at: 11.0, text: '흑이 먼저 가에 두면 안쪽은 <em>공배</em>. 백 집이 안 생겨요.' },
        { at: 11.8, count: { label: '백', n: 0, unit: '집' } }] },

    { dur: 18, head: '생각해 볼까요?', text: '가와 나 가운데 어디가 더 클까요?',
      stones: Y4, think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { c7: 'n:가', f1: 'n:나' } },
        { at: 5.8, put: ['c7', 'b'] },
        { at: 6.6, addMarks: { a7: 'sqb', b7: 'sqb' }, count: { label: '흑', n: 2, unit: '집 늘어나요' } },
        { at: 6.6, text: '가는 흑 집이 <em>2집</em> 늘고, 나는 백 집 1집을 막아요. 가가 더 커요.' }] },

    { dur: 21.5, head: '선수 끝내기', text: '흑이 별 점에 두면?',
      stones: S1,
      steps: [{ at: 0, marks: { c4: 'star' } },
        { at: 1.4, put: ['c4', 'b'], unmark: ['c4'] },
        { at: 2.2, ring: ['b4'], libs2: ['b3'], of2: 'b4', label: ['b4', '단수!'] },
        { at: 4.3, text: '백돌이 <em>단수</em>! 받지 않으면 흑이 따내요.' },
        { at: 11.4, put: ['b3', 'w'], unlib: ['b3'], ring: null, label: null },
        { at: 12.1, text: '백이 이어 받으면 <em>다시 흑 차례</em>. 이것이 <em>선수 끝내기</em>!' }] },

    { dur: 15, head: '생각해 볼까요?', text: '백 차례예요. 어디에 받아야 할까요?',
      stones: S2, think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { d4: 'star' } },
        { at: 6.2, ring: ['d5'], libs2: ['e5'], of2: 'd5' },
        { at: 7.0, put: ['e5', 'w'], unlib: ['e5'], ring: null },
        { at: 7.0, text: '마지막 활로에 이어요. 그러면 <em>다시 흑 차례</em>!' }] },

    /* ===== 정리 퀴즈 ===== */
    { dur: 15, head: '정리 퀴즈', text: '백이 먼저 둬요. 누가 이길까요?',
      n: 9, stones: E7, think: { at: 1.5, sec: 4 }, count: 'libs', countAt: 5.8, countLabel: '흑 활로', count2: 'libs2', count2At: 5.8, count2Label: '백 활로',
      steps: [{ at: 5.8, libs: ['f9', 'f8', 'f7'], of: 'e9', libs2: ['c9', 'c8'], of2: 'd8' },
        { at: 6.1, text: '흑 3개, 백 2개. 백이 먼저 둬도 <em>흑이 이겨요</em>.' },
        { at: 7.4, put: ['f9', 'w'], unlib: ['f9'] },
        { at: 9, put: ['c9', 'b'], unlib: ['c9'] },
        { at: 10.6, put: ['f8', 'w'], unlib: ['f8'] },
        { at: 12.2, put: ['c8', 'b'], unlib: ['c8'] }, { at: 12.9, cap: ['d9', 'd8', 'd7'] },
        { at: 12.9, count2: { label: '흑이 따낸 돌', n: 3 }, count: null, libs: [], libs2: [] }] },

    { dur: 16, head: '정리 퀴즈', text: '백 차례예요. 백은 어디부터 막을까요?',
      stones: E5, think: { at: 1.5, sec: 4 }, count: 'libs', countAt: 6, countLabel: '흑 활로', count2: 'libs2', count2At: 6, count2Label: '백 활로', redAtOne: true,
      steps: [{ at: 6, libs: ['b2', 'b1', 'd1'], of: 'c1', libs2: ['f2', 'f1', 'd1'], of2: 'd2', ring: ['d1'], ringColor: GRN, marks: { b2: 'ok', b1: 'ok' } },
        { at: 6.8, text: '흑의 <em>바깥 활로</em>부터! 그러면 백이 이겨요.' },
        { at: 7.6, put: ['b2', 'w'], unlib: ['b2'], unmark: ['b2'] },
        { at: 9.2, put: ['f2', 'b'], unlib: ['f2'] },
        { at: 10.8, put: ['b1', 'w'], unlib: ['b1'], unmark: ['b1'] },
        { at: 12.4, put: ['f1', 'b'], unlib: ['f1'] },
        { at: 14, put: ['d1', 'w'], unlib: ['d1'], ring: null }, { at: 14.7, cap: ['c1', 'c2'] },
        { at: 14.7, count: { label: '백이 따낸 돌', n: 2, red: true }, count2: null, libs: [], libs2: [] }] },

    { dur: 17, head: '정리 퀴즈', text: '흑이 먼저 막아야 할 가장 큰 곳은?',
      stones: Y3b, think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { d5: 'n:가', e2: 'n:나', d7: 'n:다' } },
        { at: 6.2, addMarks: { e3: 'sqw', f2: 'sqw' }, count: { label: '백', n: 2, unit: '집 생겨요' } },
        { at: 6.8, text: '나예요. 백이 두면 백 집이 <em>2집</em>. 가는 1집, 다는 공배.' }] },

    { dur: 12, card: { k: '오늘 배운 것', t: '수상전과 끝내기', itemAt: 1, gap: 2.2,
      items: ['맞닿은 두 덩어리의 활로 경주가 <em>수상전</em>이에요.', '활로를 <em>따로따로 세어</em> 견줘요. 같으면 먼저 두는 쪽이 이겨요.', '<em>바깥 활로</em>부터 막고, 함께 쓰는 활로는 맨 나중에!', '큰 곳부터 <em>끝내기</em>! 상대가 꼭 받는 <em>선수</em>는 다시 내 차례.'] } },

    { dur: 5, card: { k: '직접 해 봐요', t: '바둑 학습관 5마당', s: '수상전 · 공배 · 끝내기 · 선수를<br>바둑판에서 연습해요.' } }
  ]
};
