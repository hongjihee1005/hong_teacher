/* 바둑 개념 돋보기 4편 — 돌을 잡는 기술: 양단수·축·장문 (바둑 학습관 3마당 1~3단원, 긴 판)
   양단수 국면은 m3.js의 DBL0·DBL1과 같고, 축·축머리·장문 국면은 LAD7·LAD9·LAD9B·makeNet과 같음.
   그 밖의 국면(가장자리 양단수, 방향 고르기, 다른 방향의 장문)도 go.js(attack·dblMoves)로 수순을 구해 확인함.
   L(시작 초, '점색 점색 …') — 긴 수순을 0.6초 간격의 put 단계로 풀어 씀. */
(function () {
  function L(t0, s, gap) {
    return s.split(' ').map(function (m, k) { return { at: +(t0 + k * (gap || .6)).toFixed(2), put: [m.slice(0, -1), m.slice(-1)] }; });
  }
  var DBL0 = [['c5', 'b'], ['e5', 'b'], ['b4', 'b'], ['f4', 'b'], ['c4', 'w'], ['e4', 'w']];
  var DBL1 = [['d5', 'b'], ['c4', 'b'], ['c2', 'b'], ['d4', 'w'], ['c3', 'w']];
  var LAD7 = [['c3', 'b'], ['d2', 'b'], ['e2', 'b'], ['d3', 'w']];
  var LAD9 = [['c3', 'b'], ['d2', 'b'], ['e2', 'b'], ['d3', 'w']];
  var NET = [['d5', 'b'], ['e4', 'b'], ['f4', 'b'], ['d6', 'b'], ['e5', 'w'], ['g7', 'w']];
  var NET2 = [['f5', 'b'], ['e4', 'b'], ['d4', 'b'], ['f6', 'b'], ['e5', 'w'], ['b8', 'w']];
  var SNAP7 = [['a3', 'b'], ['b3', 'b'], ['c3', 'b'], ['c2', 'b'], ['a2', 'w'], ['b2', 'w'], ['c1', 'w'], ['d1', 'w']];
  var SNAP7X = SNAP7.concat([['a1', 'w']]);
  var SNAP7B = [['b3', 'b'], ['c3', 'b'], ['d3', 'b'], ['a2', 'b'], ['d2', 'b'], ['a1', 'b'], ['b2', 'w'], ['c2', 'w'], ['d1', 'w'], ['e1', 'w']];

  window.EP = {
    no: 4, title: '양단수·축·장문',
    beats: [
      { dur: 5, card: { k: '바둑 개념 돋보기 4편', t: '양단수·축·장문', s: '돌을 잡는 세 가지 기술<br>바둑 학습관 3마당 1~3단원' } },

      { dur: 11, card: { k: '오늘 배울 것', t: '돌을 잡는 기술', itemAt: 1, gap: 2,
        items: ['한 수로 두 곳을 단수 치는 <em>양단수</em>', '계속 단수로 몰아 잡는 <em>축</em>과 <em>축머리</em>', '그물처럼 씌워 잡는 <em>장문</em>'] } },

      /* ---------- 1. 양단수 ---------- */
      { dur: 4, card: { k: '1. 양단수', t: '두 곳을 한꺼번에 단수' } },

      { dur: 20, head: '양단수', text: '활로를 세어 봐요.',
        stones: DBL0, count: 'libs', countLabel: '왼쪽 백돌 활로', countAt: .8, count2: 'libs2', count2Label: '오른쪽 백돌 활로', count2At: .8, redAtOne: true,
        steps: [{ at: .8, libs: ['c3', 'd4'], of: 'c4', libs2: ['d4', 'e3'], of2: 'e4' },
          { at: 4, ring: ['d4'], ringColor: '#2563EB', text: '가운데 점은 두 백돌이 <em>함께 쓰는 활로</em>예요.' },
          { at: 12, put: ['d4', 'b'], unlib: ['d4'], ring: null }, { at: 12.6, label: ['d4', '양단수!'] },
          { at: 12.6, text: '한 수로 <em>둘 다 단수</em>! 이것이 <em>양단수</em>예요.' }] },

      { dur: 16, head: '한쪽만 살릴 수 있어요', text: '백은 한 번에 한 수만 둘 수 있어요.',
        stones: DBL0.concat([['d4', 'b']]), count: 'libs', countLabel: '왼쪽 백돌 활로', count2: 'libs2', count2Label: '오른쪽 백돌 활로', redAtOne: true,
        steps: [{ at: 0, libs: ['c3'], of: 'c4', libs2: ['e3'], of2: 'e4' },
          { at: 2.4, put: ['c3', 'w'], unlib: ['c3'] }, { at: 3, libs: ['b3', 'c2', 'd3'], of: 'c4' },
          { at: 6.8, text: '백이 왼쪽을 늘려 살리면, 흑은 오른쪽 백돌을 <em>따내요</em>.' },
          { at: 8.1, put: ['e3', 'b'], unlib: ['e3'] }, { at: 8.8, cap: ['e4'] },
          { at: 8.8, count2: { label: '흑이 따낸 돌', n: 1 } }] },

      { dur: 19, head: '끊어진 두 백돌', text: '비스듬히 놓인 백돌 두 개예요.',
        stones: DBL1, count: 'libs', countLabel: '위 백돌 활로', countAt: 1, count2: 'libs2', count2Label: '아래 백돌 활로', count2At: 1, redAtOne: true,
        steps: [{ at: 1, libs: ['d3', 'e4'], of: 'd4', libs2: ['b3', 'd3'], of2: 'c3' },
          { at: 5.5, put: ['d3', 'b'], unlib: ['d3'] }, { at: 6, ring: ['d3'], ringColor: '#16A34A' },
          { at: 6, text: '사이에 놓으니 <em>둘 다 단수</em>!' },
          { at: 11.3, ring: null, put: ['e4', 'w'], unlib: ['e4'] }, { at: 11.9, libs: ['e3', 'e5', 'f4'], of: 'd4' },
          { at: 11.3, text: '백이 위를 늘리면 흑은 아래 백돌을 따내요.' },
          { at: 12.9, put: ['b3', 'b'], unlib: ['b3'] }, { at: 13.6, cap: ['c3'] },
          { at: 13.6, count2: { label: '흑이 따낸 돌', n: 1 } }] },

      { dur: 17, head: '가장자리 가까이에서', text: '가장자리 가까이에서도 양단수를 찾아봐요.',
        stones: [['b2', 'b'], ['c3', 'b'], ['e3', 'b'], ['f2', 'b'], ['c2', 'w'], ['e2', 'w']],
        count: 'libs', countLabel: '왼쪽 백돌 활로', countAt: 1, count2: 'libs2', count2Label: '오른쪽 백돌 활로', count2At: 1, redAtOne: true,
        steps: [{ at: 1, libs: ['c1', 'd2'], of: 'c2', libs2: ['d2', 'e1'], of2: 'e2' },
          { at: 6.8, put: ['d2', 'b'], unlib: ['d2'] }, { at: 7.4, label: ['d2', '양단수!'] },
          { at: 7.6, text: '양단수! 백이 한쪽을 살리면 흑은 <em>다른 쪽</em>을 따내요.' },
          { at: 9.6, label: null, put: ['c1', 'w'], unlib: ['c1'] }, { at: 10.2, libs: ['b1', 'd1'], of: 'c2' },
          { at: 11.4, put: ['e1', 'b'], unlib: ['e1'] }, { at: 12.1, cap: ['e2'] },
          { at: 12.1, count2: { label: '흑이 따낸 돌', n: 1 } }] },

      { dur: 20, head: '자주 하는 실수', text: '한쪽만 단수를 치면?',
        stones: DBL0, count: 'libs', countLabel: '왼쪽 백돌 활로', countAt: 1.8, redAtOne: true,
        steps: [{ at: 1.2, put: ['c3', 'b'] }, { at: 1.8, libs: ['d4'], of: 'c4' },
          { at: 4.3, put: ['d4', 'w'], unlib: ['d4'] }, { at: 4.9, libs: ['d3', 'd5', 'e3'], of: 'c4', stagger: .3 },
          { at: 5, text: '백이 가운데에 이어 <em>활로가 3개</em>! 둘 다 살았어요.' },
          { at: 13.5, remove: ['c3', 'd4'], libs: [], count: null, marks: { c3: 'x', d4: 'ok' } },
          { at: 13.5, text: '<em>함께 쓰는 활로</em>에 두어야 양단수예요.' }] },

      { dur: 16, head: '생각해 볼까요?', text: '흑돌 하나로 두 백돌을 모두 단수 치는 곳은?', n: 9,
        stones: [['e6', 'b'], ['d5', 'b'], ['g6', 'b'], ['h5', 'b'], ['e5', 'w'], ['g5', 'w']],
        think: { at: 1.5, sec: 4 },
        steps: [{ at: 7.3, put: ['f5', 'b'] }, { at: 7.9, label: ['f5', '양단수!'], libs: ['e4'], of: 'e5', libs2: ['g4'], of2: 'g5' },
          { at: 7.9, text: '정답은 두 백돌 사이! <em>함께 쓰는 활로</em>예요.' }] },

      { dur: 17, head: '생각해 볼까요?', text: '이번엔 귀 가까이예요. 양단수 자리는 어디일까요?',
        stones: [['a3', 'b'], ['a2', 'b'], ['b4', 'b'], ['c3', 'b'], ['d3', 'b'], ['e2', 'b'], ['b3', 'w'], ['b2', 'w'], ['d2', 'w']],
        think: { at: 2, sec: 4 },
        steps: [{ at: 7.8, put: ['c2', 'b'] }, { at: 8.4, ring: ['c2'], ringColor: '#16A34A', libs: ['b1'], of: 'b2', libs2: ['d1'], of2: 'd2' },
          { at: 8.6, text: '두 덩어리 사이에 놓으니 둘 다 <em>단수</em>예요!' }] },

      /* ---------- 2. 축 ---------- */
      { dur: 4, card: { k: '2. 축', t: '계속 단수로 몰아요' } },

      { dur: 20, head: '축', text: '단수! 백이 늘면 또 단수!', n: 9, stones: LAD9,
        steps: [{ at: 0, libs: ['d4', 'e3'], of: 'd3' }, { at: 1, libs: [] }]
          .concat(L(1, 'd4b e3w f3b e4w e5b f4w g4b f5w f6b g5w h5b g6w g7b h6w h7b j6w j7b j5w j4b'))
          .concat([{ at: 5.3, text: '백은 지그재그로 늘어도 활로가 <em>2개뿐</em>이에요.' },
            { at: 12.5, cap: ['d3', 'e3', 'e4', 'f4', 'f5', 'g5', 'g6', 'h6', 'j6', 'j5'] },
            { at: 12.5, count: { label: '흑이 따낸 돌', n: 10 } },
            { at: 12.8, text: '끝까지 몰아 따냈어요. 이것이 <em>축</em>이에요.' }]) },

      { dur: 18, head: '축머리', text: '축 길 위에 백돌이 기다려요.', n: 9, stones: LAD9.concat([['h7', 'w']]),
        steps: [{ at: .8, ring: ['h7'], ringColor: '#2563EB' }, { at: 1.5, ring: null }]
          .concat(L(1.5, 'd4b e3w f3b e4w e5b f4w g4b f5w f6b g5w h5b g6w g7b h6w'))
          .concat([{ at: 6.3, text: '축으로 몰아 보면…' },
            { at: 9.9, ring: ['h6', 'h7'] },
            { at: 10.3, libs: ['h8', 'j7', 'j6'], of: 'h6', count: 'libs', label: ['h7', '축머리'] },
            { at: 10.3, text: '이어져 <em>활로 3개</em>! 이 돌이 <em>축머리</em>예요.' }]) },

      { dur: 20, head: '자주 하는 실수', text: '반대쪽에서 단수를 치면?', stones: LAD7,
        steps: [{ at: 1, put: ['e3', 'b'] }, { at: 1.6, libs: ['d4'], of: 'd3' },
          { at: 2.4, put: ['d4', 'w'], unlib: ['d4'] }, { at: 3, libs: ['c4', 'd5', 'e4'], of: 'd3', count: 'libs' },
          { at: 4.8, text: '백이 넓은 쪽으로 늘어 <em>활로 3개</em>! 도망가요.' },
          { at: 12.6, remove: ['e3', 'd4'], libs: [], count: null, marks: { e3: 'x', d4: 'ok' } },
          { at: 12.6, text: '백을 <em>내 돌 쪽</em>으로 모는 방향에서 쳐요.' }] },

      { dur: 16, head: '생각해 볼까요?', text: '어느 쪽에서 단수를 쳐야 축으로 잡을까요?', n: 9,
        stones: [['c6', 'b'], ['d7', 'b'], ['e7', 'b'], ['d6', 'w']],
        think: { at: 1.5, sec: 4 },
        steps: [{ at: .5, libs: ['d5', 'e6'], of: 'd6' },
          { at: 7.3, put: ['d5', 'b'], unlib: ['d5'], marks: { e6: 'x' } },
          { at: 7.3, text: '정답은 아래쪽! 백이 늘어도 활로가 <em>2개뿐</em>이에요.' },
          { at: 7.9, put: ['e6', 'w'], unmark: ['e6'] }, { at: 8.5, libs: ['e5', 'f6'], of: 'd6', count: 'libs' }] },

      { dur: 19, head: '생각해 볼까요?', text: '축 길에 흑돌이 있어요. 축이 될까요?', n: 9, stones: LAD9.concat([['g6', 'b']]),
        think: { at: 1.5, sec: 4 },
        steps: [{ at: .5, ring: ['g6'], ringColor: '#2563EB' }, { at: 6.8, ring: null }]
          .concat(L(6.8, 'd4b e3w f3b e4w e5b f4w g4b f5w f6b g5w h5b'))
          .concat([{ at: 6.8, text: '돼요! 흑돌이 도와서 축이 <em>더 빨리</em> 끝나요.' },
            { at: 13.5, cap: ['d3', 'e3', 'e4', 'f4', 'f5', 'g5'] },
            { at: 13.5, count: { label: '흑이 따낸 돌', n: 6 } },
            { at: 14.3, text: '백돌 <em>6개</em>를 따냈어요.' }]) },

      /* ---------- 3. 장문 ---------- */
      { dur: 4, card: { k: '3. 장문', t: '그물처럼 씌워요' } },

      { dur: 17, head: '장문', text: '축머리가 있어 축이 안 될 때는 어떻게 할까요?', n: 9, stones: NET,
        steps: [{ at: .4, ring: ['g7'], ringColor: '#2563EB' }, { at: 1, libs: ['e6', 'f5'], of: 'e5' },
          { at: 7.5, put: ['f6', 'b'], ring: null }, { at: 8.1, label: ['f6', '장문'] },
          { at: 8.1, text: '활로에 바로 두지 않고 <em>한 칸 떨어진 곳</em>에 씌워요.' }] },

      { dur: 14, head: '어디로 가도 막혀요', text: '백이 밀고 나와도…', n: 9, stones: NET.concat([['f6', 'b']]),
        steps: [{ at: 0, libs: ['e6', 'f5'], of: 'e5' },
          { at: 1, put: ['e6', 'w'], unlib: ['e6'] }, { at: 1.6, libs: ['e7', 'f5'], of: 'e5' },
          { at: 2.6, put: ['e7', 'b'], unlib: ['e7'] },
          { at: 3.8, put: ['f5', 'w'], unlib: ['f5'] }, { at: 4.4, libs: ['g5'], of: 'e5' },
          { at: 5.4, put: ['g5', 'b'], unlib: ['g5'] }, { at: 6.1, cap: ['e5', 'e6', 'f5'] },
          { at: 6.1, count: { label: '흑이 따낸 돌', n: 3 } },
          { at: 6.8, text: '어디로 가도 막혀요. 이것이 <em>장문</em>이에요.' }] },

      { dur: 16, head: '장문 자리 찾기', text: '백돌의 활로 2개 앞을 <em>한꺼번에</em> 막는 점을 찾아요.', n: 9, stones: NET2,
        steps: [{ at: .5, ring: ['b8'], ringColor: '#2563EB' }, { at: 1, libs: ['d5', 'e6'], of: 'e5', stagger: .4 },
          { at: 8.3, put: ['d6', 'b'], ring: null }, { at: 8.7, label: ['d6', '장문'] },
          { at: 8.7, text: '두 활로와 모두 이웃한 <em>비스듬한 점</em>이에요.' }] },

      { dur: 20, head: '자주 하는 실수', text: '축머리를 안 보고 단수를 치면?', n: 9, stones: NET,
        steps: [{ at: .4, ring: ['g7'], ringColor: '#2563EB' }, { at: 1, ring: null }]
          .concat(L(1, 'e6b f5w g5b f6w f7b g6w'))
          .concat([{ at: 4.6, ring: ['g6', 'g7'] },
            { at: 4.8, libs: ['g8', 'h7', 'h6'], of: 'e5', count: 'libs' },
            { at: 5.8, text: '백이 축머리와 이어져 <em>활로 3개</em>! 놓쳤어요.' },
            { at: 13.3, marks: { e6: 'x' }, ring: null },
            { at: 13.3, text: '치기 전에 축 길을 <em>미리 따라가요</em>.' }]) },

      { dur: 16, head: '생각해 볼까요?', text: '세모 백돌이 축머리예요. <em>장문</em> 자리는 어디일까요?', n: 9,
        stones: [['d5', 'b'], ['e6', 'b'], ['f6', 'b'], ['d4', 'b'], ['e5', 'w'], ['g3', 'w']],
        think: { at: 2, sec: 4 },
        steps: [{ at: 0, marks: { g3: 'tri' } },
          { at: 8, put: ['f4', 'b'] }, { at: 8.6, ring: ['f4'], ringColor: '#16A34A', libs: ['e4', 'f5'], of: 'e5' },
          { at: 8.6, text: '두 활로와 모두 이웃한 비스듬한 점이에요.' },
          { at: 10.5, ring: null, put: ['f5', 'w'], unlib: ['f5'] },
          { at: 11.3, put: ['g5', 'b'] },
          { at: 12.1, put: ['e4', 'w'], unlib: ['e4'] },
          { at: 12.9, put: ['e3', 'b'] }, { at: 13.6, cap: ['e4', 'e5', 'f5'], libs: [] },
          { at: 13.6, count: { label: '흑이 따낸 돌', n: 3 } }] },

      { dur: 17, head: '생각해 볼까요?', text: '장문을 씌우니 백이 왼쪽으로 나왔어요. 어디를 막을까요?', n: 9,
        stones: NET2.concat([['d6', 'b'], ['d5', 'w']]), count: 'libs', countAt: .5, redAtOne: true,
        think: { at: 2.5, sec: 4 },
        steps: [{ at: .5, libs: ['c5', 'e6'], of: 'e5' },
          { at: 9.3, put: ['c5', 'b'], unlib: ['c5'] },
          { at: 9.3, text: '<em>나가는 길 앞</em>을 막아요. 이제 백은 단수!' },
          { at: 12, put: ['e6', 'w'], unlib: ['e6'] }, { at: 12.6, libs: ['e7'], of: 'e5' },
          { at: 13.4, put: ['e7', 'b'], unlib: ['e7'] }, { at: 14.1, cap: ['d5', 'e5', 'e6'] },
          { at: 14.1, count: { label: '흑이 따낸 돌', n: 3 } }] },

      /* ---------- 4. 환격 ---------- */
      { dur: 4, card: { k: '4. 환격', t: '한 점 주고 더 많이 잡아요' } },

      { dur: 15, head: '먹여치기', text: '별 백돌의 활로는 2개예요.', stones: SNAP7,
        count: 'libs', countLabel: '별 백돌 활로', countAt: .8, redAtOne: true,
        steps: [{ at: 0, marks: { b2: 'star' } }, { at: .8, libs: ['a1', 'b1'], of: 'b2' },
          { at: 4.6, put: ['b1', 'b'], unlib: ['b1'] }, { at: 5.3, ring: ['b1'], ringColor: '#16A34A' },
          { at: 5.4, text: '흑이 <em>일부러</em> 따낼 수 있는 곳에 들어가요. <em>먹여치기</em>예요.' },
          { at: 11.6, ring: null, put: ['a1', 'w'], unlib: ['a1'] }, { at: 12.3, cap: ['b1'] },
          { at: 12.3, count2: { label: '백이 따낸 돌', n: 1 } }] },

      { dur: 15.5, head: '환격', text: '백이 한 점을 따냈지만, 활로가 <em>1개뿐</em>이에요.', stones: SNAP7X,
        count: 'libs', countLabel: '백 덩어리 활로', countAt: .5, redAtOne: true,
        steps: [{ at: 0, marks: { b2: 'star' } }, { at: .5, libs: ['b1'], of: 'b2' },
          { at: 7.2, put: ['b1', 'b'], unlib: ['b1'] }, { at: 7.9, cap: ['a1', 'a2', 'b2'], unmark: ['b2'] },
          { at: 7.9, count: { label: '흑이 따낸 돌', n: 3 } },
          { at: 7.9, text: '다시 두어 <em>3개</em>를 되따냈어요. <em>환격</em>이에요!' }] },

      { dur: 15, head: '다른 모양', text: '먹여치면 백이 따내고, 흑이 <em>다시</em> 두어요.', stones: SNAP7B,
        steps: [{ at: 0, marks: { b2: 'star' } },
          { at: 1.6, put: ['c1', 'b'] }, { at: 2.2, ring: ['c1'], ringColor: '#16A34A' },
          { at: 3.8, ring: null, put: ['b1', 'w'] }, { at: 4.5, cap: ['c1'] },
          { at: 6.2, put: ['c1', 'b'] }, { at: 6.9, cap: ['b1', 'b2', 'c2'], unmark: ['b2'] },
          { at: 6.9, count: { label: '흑이 따낸 돌', n: 3 } },
          { at: 8, text: '한 점을 주고 <em>3개</em>를 되따냈어요!' }] },

      { dur: 17.5, head: '자주 하는 실수', text: '반대쪽 활로에 먹여치면?', stones: SNAP7,
        steps: [{ at: 0, marks: { b2: 'star' } }, { at: .6, libs: ['a1', 'b1'], of: 'b2' },
          { at: 1.6, put: ['a1', 'b'], unlib: ['a1'] },
          { at: 3.2, put: ['b1', 'w'], unlib: ['b1'] }, { at: 3.9, cap: ['a1'] },
          { at: 4.4, libs: ['a1', 'd2', 'e1'], of: 'b2', stagger: .3, count: 'libs' },
          { at: 4.4, text: '백이 따내며 <em>이어져</em> 활로 3개!' },
          { at: 10.8, remove: ['b1'], libs: [], count: null, marks: { b2: 'star', a1: 'x', b1: 'ok' } },
          { at: 10.8, text: '백이 <em>이어 살 수 없는</em> 쪽에 먹여쳐요.' }] },

      { dur: 16, head: '생각해 볼까요?', text: '별 백돌을 환격으로 잡아요. 먹여칠 자리는 어디일까요?', n: 9,
        stones: [['c3', 'b'], ['d3', 'b'], ['e3', 'b'], ['f3', 'b'], ['g3', 'b'], ['c2', 'b'], ['g2', 'b'], ['d1', 'b'],
          ['d2', 'w'], ['e2', 'w'], ['f2', 'w'], ['g1', 'w'], ['h1', 'w']],
        think: { at: 1.5, sec: 4 },
        steps: [{ at: 0, marks: { e2: 'star' } },
          { at: 9, put: ['f1', 'b'] }, { at: 9.6, ring: ['f1'], ringColor: '#16A34A' },
          { at: 9, text: '여기에 먹여치면 <em>4개</em>를 되따내요.' },
          { at: 11, ring: null, put: ['e1', 'w'] }, { at: 11.7, cap: ['f1'] },
          { at: 13, put: ['f1', 'b'] }, { at: 13.7, cap: ['d2', 'e1', 'e2', 'f2'], unmark: ['e2'] },
          { at: 13.7, count: { label: '흑이 따낸 돌', n: 4 } }] },

      { dur: 16, head: '생각해 볼까요?', text: '먹여친 흑돌을 백이 따냈어요. 흑은 어디에 둘까요?',
        stones: [['d3', 'b'], ['e3', 'b'], ['f3', 'b'], ['d2', 'b'], ['g2', 'b'], ['g1', 'b'],
          ['e2', 'w'], ['f2', 'w'], ['f1', 'w'], ['c1', 'w'], ['d1', 'w']],
        think: { at: 1.5, sec: 4 },
        steps: [{ at: 8.5, put: ['e1', 'b'] }, { at: 9.2, cap: ['e2', 'f1', 'f2'] },
          { at: 9.2, ring: ['e1'], ringColor: '#16A34A', count: { label: '흑이 따낸 돌', n: 3 } },
          { at: 9.2, text: '따낸 바로 그 자리! 백돌 <em>3개</em>를 되따내요.' }] },

      /* ---------- 정리 퀴즈 ---------- */
      { dur: 4, card: { k: '정리 퀴즈', t: '배운 기술로 풀어 봐요' } },

      { dur: 15, head: '정리 퀴즈 1', text: '양단수 자리를 찾아봐요.', n: 9,
        stones: [['b5', 'b'], ['b4', 'b'], ['c6', 'b'], ['d5', 'b'], ['f4', 'b'], ['e5', 'b'], ['c5', 'w'], ['c4', 'w'], ['e4', 'w']],
        think: { at: 1.5, sec: 4 },
        steps: [{ at: 6, put: ['d4', 'b'] }, { at: 6.6, ring: ['d4'], ringColor: '#16A34A', libs: ['c3'], of: 'c4', libs2: ['e3'], of2: 'e4' },
          { at: 6, text: '두 백 덩어리가 함께 쓰는 활로예요. 둘 다 <em>단수</em>!' }] },

      { dur: 17, head: '정리 퀴즈 2', text: '세모 백돌이 있어요. 별 백돌을 어떻게 잡을까요?', n: 9,
        stones: [['e3', 'b'], ['f4', 'b'], ['f5', 'b'], ['d3', 'b'], ['e4', 'w'], ['c6', 'w']],
        think: { at: 2, sec: 4 },
        steps: [{ at: 0, marks: { c6: 'tri', e4: 'star' } },
          { at: 8.3, put: ['d5', 'b'] }, { at: 8.9, label: ['d5', '장문'] },
          { at: 8.3, text: '축머리 때문에 축은 안 돼요. <em>장문</em>으로 잡아요!' },
          { at: 10.1, label: null, put: ['e5', 'w'] }, { at: 10.9, put: ['e6', 'b'] },
          { at: 11.7, put: ['d4', 'w'] }, { at: 12.5, put: ['c4', 'b'] }, { at: 13.2, cap: ['d4', 'e4', 'e5'], unmark: ['e4'] },
          { at: 13.2, count: { label: '흑이 따낸 돌', n: 3 } }] },

      { dur: 15, card: { k: '오늘 배운 것', t: '양단수·축·장문', itemAt: 1, gap: 2.2,
        items: ['한 수로 두 곳을 단수 치면 <em>양단수</em>예요.', '계속 단수로 몰아 잡는 것이 <em>축</em>이에요.', '축 길에 상대 돌(<em>축머리</em>)이 있는지 먼저 봐요.', '한 칸 떨어져 씌워 잡는 것이 <em>장문</em>이에요.'] } },

      { dur: 6, card: { k: '직접 해 봐요', t: '바둑 학습관 3마당', s: '양단수 · 축 · 장문 · 환격 · 촉촉수를<br>바둑판에서 연습해요.' } }
    ]
  };
})();
