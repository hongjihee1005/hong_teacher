/* 바둑 개념 돋보기 6편 — 수상전과 끝내기 (바둑 학습관 5마당)
   수상전: 맞닿은 두 덩어리가 누가 먼저 상대 활로를 모두 막는지 겨룸(함께 쓰는 활로 없는 쉬운 모양).
   끝내기: 집의 경계에 남은 틈을 먼저 막아 내 집을 지킴(학습관 m5.js '끝내기: 집을 늘리는 곳'과 같은 생각). */
var SQ = [['b1', 'b'], ['b2', 'b'], ['b3', 'b'], ['c1', 'w'], ['c2', 'w'], ['c3', 'w'], ['b4', 'w'], ['a4', 'w'], ['c4', 'b'], ['d3', 'b'], ['d4', 'b'], ['c5', 'b']];
var WALL = [['a3', 'b'], ['c3', 'b'], ['c2', 'b'], ['c1', 'b'], ['b4', 'w'], ['c4', 'w'], ['d4', 'w'], ['d3', 'w'], ['d2', 'w'], ['d1', 'w']];
window.EP = {
  no: 6, title: '수상전과 끝내기',
  beats: [
    { dur: 5, card: { k: '바둑 개념 돋보기 6편', t: '수상전과 끝내기', s: '활로 세기 경주, 그리고 마무리<br>바둑 학습관 5마당' } },

    { dur: 10, head: '수상전', text: '흑 덩어리와 백 덩어리가 서로 맞닿아 있어요.',
      stones: SQ,
      steps: [{ at: 1.2, ring: ['b1', 'b2', 'b3'], ringColor: '#2563EB' }, { at: 2.4, ring: ['b1', 'b2', 'b3', 'c1', 'c2', 'c3'] },
        { at: 3, text: '둘 다 집이 없어서 활로가 모두 막히면 잡혀요. <em>먼저 상대 활로를 모두 막는 쪽</em>이 이겨요.' },
        { at: 6.6, text: '이렇게 겨루는 것을 <em>수상전</em>이라고 해요.' }] },

    { dur: 10, head: '활로 세어 견주기', text: '두 덩어리의 활로를 따로따로 세어 봐요.',
      stones: SQ, count: 'libs', countAt: 1, countLabel: '흑 활로', count2: 'libs2', count2At: 3, count2Label: '백 활로',
      steps: [{ at: 1, libs: ['a1', 'a2', 'a3'], of: 'b2', stagger: .4 }, { at: 3, libs2: ['d1', 'd2'], of2: 'c2', stagger: .4 },
        { at: 5.2, text: '흑은 <em>3개</em>, 백은 <em>2개</em>. 활로가 많은 흑이 유리해요.' }] },

    { dur: 15, head: '끝까지 두어 보면', text: '백이 먼저 흑의 활로를 막아도…',
      stones: SQ, count: 'libs', countAt: 0, countLabel: '흑 활로', count2: 'libs2', count2At: 0, count2Label: '백 활로',
      steps: [{ at: 0, libs: ['a1', 'a2', 'a3'], of: 'b2', libs2: ['d1', 'd2'], of2: 'c2' },
        { at: 1.4, put: ['a1', 'w'], unlib: ['a1'] },
        { at: 3, put: ['d1', 'b'], unlib: ['d1'] }, { at: 3.4, text: '흑도 백의 활로를 막아요.' },
        { at: 5, put: ['a2', 'w'], unlib: ['a2'] }, { at: 5.6, text: '흑은 활로가 1개 남았지만 지금은 <em>흑 차례</em>예요.' },
        { at: 8, put: ['d2', 'b'], unlib: ['d2'] }, { at: 8.8, cap: ['c1', 'c2', 'c3'] },
        { at: 8.8, count2: { label: '흑이 따낸 돌', n: 3 } },
        { at: 9.6, text: '흑이 먼저 백의 활로를 모두 막아 <em>수상전에서 이겼어요</em>.' }] },

    { dur: 13, head: '울타리의 틈', text: '흑 울타리에 <em>틈</em>이 하나 있어요.',
      stones: WALL,
      steps: [{ at: 1.2, ring: ['b3'], ringColor: '#DC2626' },
        { at: 3, put: ['b3', 'w'], ring: null }, { at: 3.6, text: '백이 먼저 틈으로 들어오면…' },
        { at: 5.6, put: ['b2', 'b'] },
        { at: 6.6, marks: { a1: 'sqb', a2: 'sqb', b1: 'sqb' } }, { at: 6.6, count: { label: '흑', n: 3, unit: '집' } },
        { at: 7.2, text: '흑이 안쪽을 막아야 해서 집이 <em>3집</em>으로 줄었어요.' }] },

    { dur: 13, head: '끝내기', text: '이번에는 흑이 먼저 틈을 막아요.',
      stones: WALL,
      steps: [{ at: 1.2, put: ['b3', 'b'] },
        { at: 2.2, marks: { a1: 'sqb', a2: 'sqb', b1: 'sqb', b2: 'sqb' } }, { at: 2.2, count: { label: '흑', n: 4, unit: '집' } },
        { at: 3, text: '흑 집은 <em>4집</em> 그대로예요. 먼저 둔 쪽이 1집 이득이에요.' },
        { at: 7, text: '대국 끝 무렵, 집의 경계를 마무리하며 집을 늘리고 지키는 것을 <em>끝내기</em>라고 해요.' }] },

    { dur: 11, card: { k: '오늘 배운 것', t: '수상전과 끝내기', itemAt: 1, gap: 2,
      items: ['맞닿은 두 덩어리의 활로 경주가 <em>수상전</em>이에요.', '활로를 <em>따로따로 세어</em> 견주고, 상대 활로부터 막아요.', '경계의 틈을 먼저 막아 집을 지키는 것이 <em>끝내기</em>예요.'] } },

    { dur: 5, card: { k: '직접 해 봐요', t: '바둑 학습관 5마당', s: '수상전 · 공배 · 끝내기를<br>바둑판에서 연습해요.' } }
  ]
};
