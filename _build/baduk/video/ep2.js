/* 바둑 개념 돋보기 2편 — 둘 수 없는 곳과 패 (바둑 학습관 2마당 1·2단원) · 긴 판
   낱말은 학습관(m2.js)과 같게: '숨 쉴 곳이 없는 점', '착수 금지', '덩어리 전체의 활로', '마지막 활로', '패', '되따내기', '팻감'.
   흑(학생)이 놓는 쪽, 백돌이 둘러싼 쪽. 패 모양은 m2의 KO0(흑 c6 b5 c4 · 백 d6 e5 d4 c5)을 씀. */
window.EP = {
  no: 2, title: '둘 수 없는 곳과 패',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 2편', t: '둘 수 없는 곳과 패', s: '아무 데나 놓아도 될까요?<br>바둑 학습관 2마당 1·2단원' } },

    { dur: 11, card: { k: '오늘 배울 것', t: '둘 수 없는 곳과 패', itemAt: 1.2, gap: 2.4,
      items: ['돌을 <em>놓을 수 없는 곳</em>', '막혀 있어도 <em>따내면</em> 놓을 수 있는 곳', '서로 따내는 모양 <em>패</em>와 <em>팻감</em>'] } },

    /* ===== 1. 둘 수 없는 곳 ===== */
    { dur: 4, card: { k: '1. 둘 수 없는 곳', t: '숨 쉴 곳이 없는 점' } },

    { dur: 17, head: '숨 쉴 곳이 없는 점', text: '백돌 네 개가 빈 점을 사방에서 막았어요.',
      stones: [['d5', 'w'], ['c4', 'w'], ['e4', 'w'], ['d3', 'w']],
      steps: [{ at: .8, ring: ['d4'], ringColor: '#2563EB' },
        { at: 7.2, put: ['d4', 'b'], illegal: 'suicide', ring: null },
        { at: 7.8, text: '놓으면 활로가 0개! 이런 곳이 <em>착수 금지</em>예요.' },
        { at: 9.6, remove: ['d4'], marks: { d4: 'x' } }] },


    { dur: 17, head: '귀퉁이와 가장자리', text: '귀퉁이와 가장자리는 <em>더 적은 돌</em>로 막혀요.',
      stones: [['a2', 'w'], ['b1', 'w'], ['g5', 'w'], ['f4', 'w'], ['g3', 'w']],
      steps: [{ at: 1.2, ring: ['a1', 'g4'], ringColor: '#2563EB' },
        { at: 7.1, put: ['a1', 'b'], illegal: 'suicide', ring: null },
        { at: 7.3, text: '귀퉁이는 <em>두 개</em>로 막혀요.' },
        { at: 8.5, remove: ['a1'], marks: { a1: 'x' } },
        { at: 12.1, put: ['g4', 'b'], illegal: 'suicide' },
        { at: 12.3, text: '가장자리는 <em>세 개</em>예요.' },
        { at: 13.5, remove: ['g4'], addMarks: { g4: 'x' } }] },

    { dur: 19, head: '이어 놓아도', text: '흑돌의 활로는 아래 점 <em>하나뿐</em>이에요.',
      stones: [['c5', 'w'], ['b4', 'w'], ['c4', 'b'], ['d4', 'w'], ['b3', 'w'], ['d3', 'w'], ['c2', 'w']],
      count: 'libs', countAt: 1, redAtOne: true,
      steps: [{ at: 1, libs: ['c3'], of: 'c4' },
        { at: 6.6, text: '여기에 이어 놓으면?' },
        { at: 10.3, put: ['c3', 'b'], illegal: 'suicide', unlib: ['c3'], ring: ['c4', 'c3'] },
        { at: 10.3, count: { label: '덩어리 활로', n: 0, red: true } },
        { at: 11.1, text: '덩어리도 활로가 0개! <em>놓을 수 없어요</em>.' },
        { at: 14.5, remove: ['c3'], ring: null, marks: { c3: 'x' } }] },

    { dur: 19, head: '자주 하는 실수', text: '백돌 세 개로 막힌 점. 여기도 못 놓을까요?',
      stones: [['d5', 'w'], ['c4', 'w'], ['e4', 'w']],
      steps: [{ at: 1.6, marks: { d4: 'x' } }, { at: 1.6, label: ['d4', '못 놓아?'] },
        { at: 7.8, text: '아니에요! 아래가 비었어요.', unmark: ['d4'], label: null },
        { at: 8.4, put: ['d4', 'b'] }, { at: 9.2, libs: ['d3'], of: 'd4', count: { label: '활로', n: 1, red: true } },
        { at: 13.1, text: '활로가 남아 <em>놓을 수 있어요</em>.' }] },

    { dur: 19.5, head: '생각해 볼까요?', text: '흑이 <em>놓을 수 없는 점</em>은 몇 곳?',
      stones: [['d5', 'w'], ['c4', 'w'], ['e4', 'w'], ['d3', 'w'], ['a2', 'w'], ['b1', 'w'], ['e1', 'w'], ['f2', 'w']],
      think: { at: 1.5, sec: 4 },
      steps: [{ at: 6.1, text: '<em>두 곳</em>이에요. 사방이 막혔어요.', marks: { d4: 'x', a1: 'x' }, stagger: .5 },
        { at: 6.1, count: { label: '놓을 수 없는 점', n: 2, unit: '곳', red: true } },
        { at: 12, text: '오른쪽 아래는 옆이 비어 놓을 수 있어요.', addMarks: { f1: 'ok' }, libs: ['g1'] }] },

    { dur: 19, head: '생각해 볼까요?', text: '흑이 별 점에 놓을 수 있을까요?',
      stones: [['e1', 'b'], ['d1', 'w'], ['f1', 'w'], ['d2', 'w'], ['f2', 'w'], ['e3', 'w']],
      think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { e2: 'star' } },
        { at: 5.8, put: ['e2', 'b'], illegal: 'suicide', marks: {}, ring: ['e1', 'e2'] },
        { at: 6.2, text: '<em>놓을 수 없어요</em>. 활로가 0개예요.' },
        { at: 9.3, remove: ['e2'], ring: null, marks: { e2: 'x' } },
        { at: 12.5, text: '가장자리도 <em>덩어리 전체</em>를 세어요.' }] },

    /* ===== 2. 따내면 놓을 수 있어요 ===== */
    { dur: 4, card: { k: '2. 따내면 놓을 수 있어요', t: '막혀도 놓을 수 있는 점' } },

    { dur: 19, head: '따내면 놓을 수 있어요', text: '가운데 빈 점은 사방이 막혔어요.',
      stones: [['d7', 'b'], ['c6', 'b'], ['e6', 'b'], ['c5', 'b'], ['e5', 'b'], ['d6', 'w'], ['d5', 'w'], ['c4', 'w'], ['e4', 'w'], ['d3', 'w']],
      count: 'libs', countAt: 6.2, redAtOne: true,
      steps: [{ at: .8, ring: ['d4'], ringColor: '#2563EB' },
        { at: 6, text: '위쪽 백돌 두 개의 <em>마지막 활로</em>예요.' },
        { at: 6.2, libs: ['d4'], of: 'd5', ring: ['d5', 'd6'] },
        { at: 12, put: ['d4', 'b'], unlib: ['d4'], ring: null },
        { at: 12.7, cap: ['d5', 'd6'] }, { at: 12.7, count: { label: '흑이 따낸 돌', n: 2 } },
        { at: 12.7, text: '<em>따내면</em> 막혀도 놓을 수 있어요.' }] },

    { dur: 17.5, head: '귀퉁이에서도', text: '귀퉁이 빈 점도 막혔어요.',
      stones: [['a2', 'w'], ['b1', 'w'], ['c1', 'w'], ['b2', 'b'], ['c2', 'b'], ['d1', 'b']],
      count: 'libs', countAt: 5.2, redAtOne: true,
      steps: [{ at: .8, ring: ['a1'], ringColor: '#2563EB' },
        { at: 5, text: '아래쪽 백돌 두 개의 마지막 활로예요.' },
        { at: 5.2, libs: ['a1'], of: 'b1', ring: ['b1', 'c1'] },
        { at: 11, put: ['a1', 'b'], unlib: ['a1'], ring: null },
        { at: 11.7, cap: ['b1', 'c1'] }, { at: 11.7, count: { label: '흑이 따낸 돌', n: 2 } },
        { at: 11.75, text: '따내니까 <em>놓을 수 있어요</em>.' }] },

    { dur: 20, head: '자주 하는 실수', text: '가운데에 놓으면 위쪽 백돌을 따낼까요?',
      stones: [['c6', 'b'], ['e6', 'b'], ['c5', 'b'], ['e5', 'b'], ['d6', 'w'], ['d5', 'w'], ['c4', 'w'], ['e4', 'w'], ['d3', 'w']],
      count: 'libs', countAt: 7.3,
      steps: [{ at: 1, ring: ['d5', 'd6'] }, { at: 1.6, marks: { d4: 'x' } },
        { at: 6.8, text: '아니에요! 활로를 세어 봐요.', unmark: ['d4'] },
        { at: 7.3, libs: ['d7', 'd4'], of: 'd5', stagger: .6 },
        { at: 12.4, text: '활로가 2개라 못 따내요. <em>착수 금지</em>예요.', count: { label: '백돌 활로', n: 2 } },
        { at: 13, put: ['d4', 'b'], illegal: 'suicide', ring: null },
        { at: 14.2, remove: ['d4'], marks: { d4: 'x' }, libs: [] }] },

    { dur: 19, head: '생각해 볼까요?', text: '흑이 별 점에 놓을 수 있을까요?',
      stones: [['c1', 'w'], ['d2', 'w'], ['e1', 'w'], ['f1', 'w'], ['e2', 'b'], ['f2', 'b'], ['g1', 'b']],
      think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { d1: 'star' } },
        { at: 5.8, put: ['d1', 'b'], marks: {} }, { at: 6.5, cap: ['e1', 'f1'] }, { at: 6.5, count: { label: '흑이 따낸 돌', n: 2 } },
        { at: 6.1, text: '<em>놓을 수 있어요</em>! 두 점을 따내요.' },
        { at: 12.6, text: '따낼 수 있으면 놓을 수 있어요.' }] },

    { dur: 18, head: '생각해 볼까요?', text: '①, ② 중 흑이 놓을 수 있는 곳은?',
      stones: [['f7', 'w'], ['e6', 'w'], ['g6', 'w'], ['f5', 'w'],
        ['c5', 'w'], ['c4', 'w'], ['b3', 'w'], ['d3', 'w'], ['c2', 'w'], ['c6', 'b'], ['b5', 'b'], ['b4', 'b'], ['d5', 'b'], ['d4', 'b']],
      think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { f6: 'n:1', c3: 'n:2' } },
        { at: 6.8, text: '②예요! 두 점을 따내요.' },
        { at: 7.2, put: ['c3', 'b'], marks: { f6: 'n:1' } }, { at: 7.9, cap: ['c4', 'c5'] }, { at: 7.9, count: { label: '흑이 따낸 돌', n: 2 } },
        { at: 12, text: '①은 못 따내서 <em>착수 금지</em>예요.', marks: { f6: 'x' } }] },

    /* ===== 3. 패와 팻감 ===== */
    { dur: 4, card: { k: '3. 패와 팻감', t: '서로 따내는 모양, 패' } },

    { dur: 20, head: '패', text: '백 한 점은 활로가 1개예요.',
      stones: [['c6', 'b'], ['b5', 'b'], ['c4', 'b'], ['d6', 'w'], ['e5', 'w'], ['d4', 'w'], ['c5', 'w']],
      count: 'libs', countAt: 1, redAtOne: true,
      steps: [{ at: 1, libs: ['d5'], of: 'c5', ring: ['c5'] },
        { at: 5.4, put: ['d5', 'b'], unlib: ['d5'], ring: null, count: null }, { at: 6.1, cap: ['c5'] },
        { at: 6.1, text: '따냈어요! 그런데 흑돌도 활로가 1개예요.' },
        { at: 7, libs2: ['c5'], of2: 'd5' },
        { at: 13.4, text: '서로 한 점씩 따내는 모양, <em>패</em>예요.', label: ['d5', '패'] }] },

    { dur: 17, head: '가장자리의 패', text: '가장자리에서도 패가 생겨요.',
      stones: [['c1', 'b'], ['d2', 'b'], ['d1', 'w'], ['f1', 'w'], ['e2', 'w']],
      count: 'libs', countAt: 1, redAtOne: true,
      steps: [{ at: 1, libs: ['e1'], of: 'd1', ring: ['d1'] },
        { at: 4.6, put: ['e1', 'b'], unlib: ['e1'], ring: null, count: null }, { at: 5.3, cap: ['d1'] },
        { at: 5.3, text: '흑돌도 활로가 1개예요.' },
        { at: 6, libs2: ['d1'], of2: 'e1' },
        { at: 10.3, text: '백도 되따낼 수 있는 모양, <em>패</em>예요.', label: ['e1', '패'] }] },

    { dur: 19, head: '바로 되따내기는 안 돼요', text: '흑이 패를 따냈어요. 백이 바로 되따내면?',
      stones: [['c6', 'b'], ['b5', 'b'], ['c4', 'b'], ['d5', 'b'], ['d6', 'w'], ['e5', 'w'], ['d4', 'w']], ko: 'c5',
      steps: [{ at: 7.3, put: ['c5', 'w'], illegal: 'ko' },
        { at: 7.3, text: '안 돼요! 바로는 <em>되따낼 수 없어요</em>.' },
        { at: 8.5, remove: ['c5'], marks: { c5: 'x' } },
        { at: 13.9, text: '끝없이 따내기만 하니까요.' }] },

    { dur: 18.5, head: '팻감', text: '백은 먼저 <em>다른 곳</em>에 단수를 쳐요.',
      stones: [['c6', 'b'], ['b5', 'b'], ['c4', 'b'], ['d5', 'b'], ['f2', 'b'], ['d6', 'w'], ['e5', 'w'], ['d4', 'w'], ['f3', 'w'], ['g2', 'w']], ko: 'c5',
      steps: [{ at: 1.2, put: ['e2', 'w'] }, { at: 1.8, ring: ['f2'], label: ['f2', '단수!'] },
        { at: 6.3, text: '흑이 받으면 백이 <em>되따내요</em>.' },
        { at: 6.6, put: ['f1', 'b'], ring: null, label: null },
        { at: 8.9, put: ['c5', 'w'] }, { at: 9.6, cap: ['d5'] },
        { at: 11.6, text: '이런 수가 <em>팻감</em>이에요. 단수가 좋아요.' },
        { at: 11.6, ring: ['e2'], ringColor: '#16A34A' }] },

    { dur: 18, head: '자주 하는 실수', text: '백이 되따냈어요. 흑도 바로 따낼까요?',
      stones: [['c6', 'b'], ['b5', 'b'], ['c4', 'b'], ['f2', 'b'], ['f1', 'b'], ['d6', 'w'], ['e5', 'w'], ['d4', 'w'], ['c5', 'w'], ['f3', 'w'], ['g2', 'w'], ['e2', 'w']], ko: 'd5',
      steps: [{ at: 1, ring: ['d5'], ringColor: '#2563EB' },
        { at: 6.6, put: ['d5', 'b'], illegal: 'ko', ring: null },
        { at: 6.8, text: '안 돼요! 흑도 <em>못 되따내요</em>.' },
        { at: 7.8, remove: ['d5'], marks: { d5: 'x' } },
        { at: 12.4, text: '흑도 먼저 <em>팻감</em>을 써야 해요.' }] },

    { dur: 18.5, head: '생각해 볼까요?', text: '흑이 방금 패를 따냈어요. 백이 별 점에 놓으면?',
      stones: [['c1', 'b'], ['d2', 'b'], ['e1', 'b'], ['f1', 'w'], ['e2', 'w']], ko: 'd1',
      think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { d1: 'star' } },
        { at: 8.25, text: '<em>안 돼요</em>! 바로 되따내기예요.' },
        { at: 8.5, put: ['d1', 'w'], illegal: 'ko', marks: {} },
        { at: 9.6, remove: ['d1'], marks: { d1: 'x' } },
        { at: 13.75, text: '먼저 <em>팻감</em>을 써야 해요.' }] },

    { dur: 18, head: '생각해 볼까요?', text: '①, ② 중 백의 좋은 팻감은?',
      stones: [['c6', 'b'], ['b5', 'b'], ['c4', 'b'], ['d5', 'b'], ['b2', 'b'], ['d6', 'w'], ['e5', 'w'], ['d4', 'w'], ['a2', 'w'], ['b1', 'w']], ko: 'c5',
      think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { b3: 'n:1', f2: 'n:2' } },
        { at: 5.8, text: '①이에요! <em>단수</em>예요.' },
        { at: 6.1, put: ['b3', 'w'], marks: {} }, { at: 6.7, ring: ['b2'], label: ['b2', '단수!'] },
        { at: 10.3, text: '흑은 꼭 받아야 해요. 안 그러면 따내져요.' }] },

    /* ===== 정리 퀴즈 ===== */
    { dur: 19, head: '정리 퀴즈', text: '①②③ 중 흑이 <em>놓을 수 없는 점</em>은?',
      stones: [['a6', 'w'], ['b7', 'w'], ['f1', 'w'], ['g2', 'w'], ['g3', 'w'], ['f2', 'b'], ['f3', 'b'], ['g4', 'b'], ['c4', 'w'], ['b3', 'w'], ['d3', 'w']],
      think: { at: 1.5, sec: 4 },
      steps: [{ at: 0, marks: { a7: 'n:1', g1: 'n:2', c3: 'n:3' } },
        { at: 6.5, text: '①이에요. 귀퉁이가 막혔어요.', marks: { a7: 'x', g1: 'n:2', c3: 'n:3' } },
        { at: 12.1, text: '②는 따내고, ③은 활로가 남아요.' },
        { at: 12.3, put: ['g1', 'b'], marks: { a7: 'x', c3: 'ok' } }, { at: 13, cap: ['g2', 'g3'] }] },


    { dur: 21, head: '정리 퀴즈', text: '백이 팻감을 쓰고 흑이 받았어요. 백이 별 점에 놓으면?',
      stones: [['c1', 'b'], ['d2', 'b'], ['e1', 'b'], ['f1', 'w'], ['e2', 'w'], ['b6', 'b'], ['b5', 'b'], ['a6', 'w'], ['b7', 'w'], ['c6', 'w']],
      think: { at: 2, sec: 4 },
      steps: [{ at: 0, marks: { d1: 'star' } }, { at: .8, ring: ['c6', 'b5'], ringColor: '#2563EB' },
        { at: 9.3, text: '<em>놓을 수 있어요</em>! 팻감을 썼으니까요.', ring: null },
        { at: 9.5, put: ['d1', 'w'], marks: {} }, { at: 10.2, cap: ['e1'] },
        { at: 15.9, text: '흑이 팻감을 쓸 차례예요.' }] },

    { dur: 13, card: { k: '오늘 배운 것', t: '둘 수 없는 곳과 패', itemAt: 1, gap: 2.4,
      items: ['활로가 0개가 되는 점은 <em>착수 금지</em>예요.', '막힌 점이라도 <em>따낼 수 있으면</em> 놓을 수 있어요.', '<em>패</em>는 상대가 따낸 바로 다음에 되따낼 수 없어요.', '먼저 <em>팻감</em>을 쓰고, 상대가 받으면 되따내요.'] } },

    { dur: 6, card: { k: '직접 해 봐요', t: '바둑 학습관 2마당', s: '놓을 수 있을까? · 패 · 팻감을<br>바둑판에서 연습해요.' } }
  ]
};
