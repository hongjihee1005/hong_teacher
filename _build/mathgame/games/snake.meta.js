  /* 숫자 먹는 뱀 (2026-12-07) — games/snake.js */
  GAMES.push({ id: 'snake', pl: [1, 1], nm: '숫자 먹는 뱀', de: '방향을 바꿔 뱀이 정답 숫자를 냠! 먹을수록 길어져요. 틀린 숫자와 벽, 내 몸은 피해요.', stars: [5, 12, 20], noTxt: '여러 수를 쓰는 문제는 뱀 게임에서 하지 않아요.' });
  GBY.snake = GAMES[GAMES.length - 1];
  THUMB.snake = '<svg viewBox="0 0 160 100" aria-hidden="true"><rect width="160" height="100" rx="14" fill="#2F7D4F"/><rect x="10" y="10" width="140" height="80" rx="8" fill="#A8DC7E"/>' +
    '<path d="M10 30h140M10 50h140M10 70h140M30 10v80M50 10v80M70 10v80M90 10v80M110 10v80M130 10v80" stroke="#97CE6E" stroke-width="1.5"/>' +
    '<path d="M30 70h40V50h30" fill="none" stroke="#F59E2E" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="102" cy="50" r="9" fill="#F08A1C"/><circle cx="105" cy="46" r="2.4" fill="#2A221C"/><circle cx="105" cy="54" r="2.4" fill="#2A221C"/>' +
    '<circle cx="128" cy="30" r="9" fill="#fff"/><text x="128" y="34.5" font-size="12" text-anchor="middle" fill="#2A221C">12</text><circle cx="50" cy="30" r="9" fill="#fff"/><text x="50" y="34.5" font-size="12" text-anchor="middle" fill="#2A221C">8</text></svg>';
