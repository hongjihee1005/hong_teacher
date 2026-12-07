  GAMES.push({ id: 'bingoduel', pl: [2, 2], two: true, nm: '빙고 대결', de: '두 사람이 같은 문제를 보고 각자 판에서 답 칸을 찾아요. 먼저 찾은 사람만 칠할 수 있어요! 먼저 한 줄을 만들면 이겨요.', how: '같은 답 16개를 서로 다르게 섞은 판 · 먼저 찾은 사람이 칠해요', noTxt: '크기 비교·여러 수 쓰기 문제는 빙고 판에 쓰지 않아요.' });
  GBY.bingoduel = GAMES[GAMES.length - 1];
  THUMB.bingoduel = '<svg viewBox="0 0 160 100" aria-hidden="true"><rect width="160" height="100" rx="14" fill="#EAF0FF"/>' +
    bingoThumbBoard(8, 22, 62, '#4DA3FF', [1, 6, 11, 4], []) + bingoThumbBoard(90, 22, 62, '#FF6B6B', [2, 7, 9, 13], []) +
    '<rect x="62" y="6" width="36" height="16" rx="8" fill="#fff"/><text x="80" y="18" font-size="11" text-anchor="middle" fill="#2A221C">3×4</text></svg>';
