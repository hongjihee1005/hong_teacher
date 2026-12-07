  /* 혼자 빙고·빙고 대결(2026-12-07) — 카드 그림 */
  function bingoThumbBoard(x, y, s, col, marks, line) {   // 4×4 작은 판: marks = 칠한 칸 번호, line = 금색 줄 칸 번호
    var h = '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="6" fill="' + col + '"/>', c = (s - 10) / 4;
    for (var i = 0; i < 16; i++) {
      var cx = x + 5 + (i % 4) * c, cy = y + 5 + Math.floor(i / 4) * c, on = marks.indexOf(i) >= 0, ln = line.indexOf(i) >= 0;
      h += '<rect x="' + (cx + 1) + '" y="' + (cy + 1) + '" width="' + (c - 2) + '" height="' + (c - 2) + '" rx="3" fill="' + (ln ? '#FFE08A' : '#FFFDF7') + '"/>';
      if (on) h += '<circle cx="' + (cx + c / 2) + '" cy="' + (cy + c / 2) + '" r="' + (c * .32) + '" fill="none" stroke="#E5484D" stroke-width="2.2"/>';
    }
    return h;
  }
  GAMES.push({ id: 'bingo', pl: [1, 1], nm: '혼자 빙고', de: '문제의 답이 적힌 칸을 판에서 찾아 콕! 가로·세로·대각선 한 줄이면 빙고, 3줄을 만들면 이겨요.', stars: [1, 2, 3], noTxt: '크기 비교·여러 수 쓰기 문제는 빙고 판에 쓰지 않아요.' });
  GBY.bingo = GAMES[GAMES.length - 1];
  THUMB.bingo = '<svg viewBox="0 0 160 100" aria-hidden="true"><rect width="160" height="100" rx="14" fill="#FFE3EC"/><circle cx="20" cy="18" r="5" fill="#FFB3C8"/><circle cx="142" cy="84" r="7" fill="#FFB3C8"/>' +
    bingoThumbBoard(40, 8, 84, '#E85D8A', [0, 5, 10, 15, 3, 9, 12], [0, 5, 10, 15]) +
    '<path d="M48 16 116 84" stroke="#F5A300" stroke-width="3.5" stroke-linecap="round" opacity=".85"/></svg>';
