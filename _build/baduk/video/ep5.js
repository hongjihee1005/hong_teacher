/* 바둑 개념 돋보기 5편 — 집과 두 집 (바둑 학습관 4마당 1~3단원)
   학습관 m4.js처럼 흑 덩어리가 살고 백이 노림. 옥집 규칙: 가장자리·귀는 대각선에 상대 돌 1개만 있어도 옥집. */
window.EP = {
  no: 5, title: '집과 두 집',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 5편', t: '집과 두 집', s: '살아 있는 돌은 어떤 모양일까요?<br>바둑 학습관 4마당 1~3단원' } },

    { dur: 11, head: '집', text: '흑돌이 귀퉁이를 울타리처럼 둘러쌌어요.',
      stones: [['a3', 'b'], ['b3', 'b'], ['c3', 'b'], ['c2', 'b'], ['c1', 'b']],
      steps: [{ at: 1.6, marks: { a1: 'sqb', a2: 'sqb', b1: 'sqb', b2: 'sqb' }, stagger: .4 },
        { at: 1.6, count: { label: '흑', n: 4, unit: '집' } },
        { at: 3.6, text: '내 돌로 둘러싼 <em>빈 점</em>이 <em>집</em>이에요. 빈 점 하나가 한 집, 모두 4집이에요.' },
        { at: 7.4, text: '판 가장자리는 <em>울타리</em> 구실을 해 줘요.' }] },

    { dur: 11, head: '누구 집이 많을까', text: '흑과 백이 판을 둘로 나눴어요.',
      stones: [['c1','b'],['d1','w'],['c2','b'],['d2','w'],['c3','b'],['d3','w'],['c4','b'],['d4','w'],['c5','b'],['d5','w'],['c6','b'],['d6','w'],['c7','b'],['d7','w']],
      steps: [{ at: 1.4, marks: { a7: 'sqb',b7: 'sqb',e7: 'sqw',f7: 'sqw',g7: 'sqw',a6: 'sqb',b6: 'sqb',e6: 'sqw',f6: 'sqw',g6: 'sqw',a5: 'sqb',b5: 'sqb',e5: 'sqw',f5: 'sqw',g5: 'sqw',a4: 'sqb',b4: 'sqb',e4: 'sqw',f4: 'sqw',g4: 'sqw',a3: 'sqb',b3: 'sqb',e3: 'sqw',f3: 'sqw',g3: 'sqw',a2: 'sqb',b2: 'sqb',e2: 'sqw',f2: 'sqw',g2: 'sqw',a1: 'sqb',b1: 'sqb',e1: 'sqw',f1: 'sqw',g1: 'sqw' }, stagger: .06 },
        { at: 1.4, count: { label: '흑', n: 14, unit: '집' } }, { at: 1.4, count2: { label: '백', n: 21, unit: '집' } },
        { at: 4.4, text: '둘러싼 빈 점을 세어 보면 흑 <em>14집</em>, 백 <em>21집</em>이에요. 집이 많은 쪽이 이겨요.' }] },

    { dur: 14, head: '두 집이면 살아요', text: '흑 덩어리 안에 따로 떨어진 집이 두 개 있어요.',
      stones: [['a2', 'b'], ['b2', 'b'], ['b1', 'b'], ['c2', 'b'], ['d2', 'b'], ['d1', 'b'],
        ['a3', 'w'], ['b3', 'w'], ['c3', 'w'], ['d3', 'w'], ['e2', 'w'], ['e1', 'w']],
      steps: [{ at: 1.2, marks: { a1: 'ok', c1: 'ok' } }, { at: 1.2, libs: ['a1', 'c1'], of: 'b2' },
        { at: 3.2, put: ['a1', 'w'], illegal: 'suicide' }, { at: 4, text: '백이 한쪽 집에 두면 활로가 0개, <em>놓을 수 없어요</em>.' },
        { at: 5.6, remove: ['a1'], marks: { a1: 'x', c1: 'ok' } },
        { at: 6.6, put: ['c1', 'w'], illegal: 'suicide' }, { at: 7.6, remove: ['c1'], marks: { a1: 'x', c1: 'x' } },
        { at: 8.2, text: '두 집 모두 들어갈 수 없으니 흑은 영영 잡히지 않아요. <em>두 집이면 살아요</em>.' }] },

    { dur: 11, head: '한 집은 잡혀요', text: '이번에는 집이 하나뿐이에요.',
      stones: [['a2', 'b'], ['b2', 'b'], ['b1', 'b'], ['a3', 'w'], ['b3', 'w'], ['c2', 'w'], ['c1', 'w']],
      count: 'libs', countAt: 1, redAtOne: true,
      steps: [{ at: 1, libs: ['a1'], of: 'b2' },
        { at: 2.6, text: '흑 덩어리의 활로는 그 집 하나, 이미 <em>단수</em>예요.' },
        { at: 5, put: ['a1', 'w'], unlib: ['a1'] }, { at: 5.8, cap: ['a2', 'b2', 'b1'] },
        { at: 5.8, count: { label: '백이 따낸 돌', n: 3 } },
        { at: 6.6, text: '마지막 활로라서 백은 집 안에 놓아 <em>따낼 수 있어요</em>.' }] },

    { dur: 15, head: '옥집', text: '흑돌이 둘러싼 빈 점, 정말 집일까요?',
      stones: [['b1', 'b'], ['b2', 'b'], ['c2', 'b'], ['d1', 'b'], ['d2', 'w'], ['e1', 'w']],
      steps: [{ at: 1, marks: { c1: 'tri' } },
        { at: 2.4, ring: ['d2'], ringColor: '#DC2626' },
        { at: 2.6, text: '집의 대각선 점에 <em>백돌</em>이 있어요. 그래서 오른쪽 흑돌은 활로가 하나예요.' },
        { at: 5.2, libs2: ['c1'], of2: 'd1' },
        { at: 7.4, ring: null, put: ['c1', 'w'], unmark: ['c1'], unlib: ['c1'] }, { at: 8.2, cap: ['d1'] },
        { at: 9, text: '백이 들어와 흑돌을 따냈어요. 집처럼 보였지만 <em>진짜 집이 아니에요</em>.' },
        { at: 11.6, text: '이런 가짜 집을 <em>옥집</em>이라고 해요. 가장자리에서는 대각선에 상대 돌이 1개만 있어도 옥집이에요.' }] },

    { dur: 11, card: { k: '오늘 배운 것', t: '집과 두 집', itemAt: 1, gap: 2,
      items: ['내 돌로 둘러싼 빈 점이 <em>집</em>이에요.', '따로 떨어진 집이 <em>두 개</em>면 살아요. 한 집은 잡혀요.', '대각선이 상대 돌에 막힌 집은 <em>옥집</em>(가짜 집)이에요.'] } },

    { dur: 5, card: { k: '직접 해 봐요', t: '바둑 학습관 4마당', s: '집 세기 · 두 집 · 옥집 · 사활을<br>바둑판에서 연습해요.' } }
  ]
};
