  /* 모둠 이어 풀기 (2026-12-07, 함께 2~4명 협동) — games/relay.js */
  GAMES.push({ id: 'relay', pl: [2, 4], timer: true, two: true, nm: '모둠 이어 풀기', de: '한 화면에서 차례대로 한 문제씩! 바통을 이어 받아 모둠이 함께 20문제를 시간 안에 채워요.', how: '차례대로 한 문제씩 · 모두가 한 팀' });
  GBY.relay = GAMES[GAMES.length - 1];
  THUMB.relay = '<svg viewBox="0 0 160 100" aria-hidden="true"><rect width="160" height="100" rx="14" fill="#CDEBFF"/><rect y="62" width="160" height="38" fill="#9BD37C"/><path d="M0 74h160M0 88h160" stroke="#fff" stroke-width="2" opacity=".7"/>' +
    '<g transform="translate(14 22) scale(.55)">' + kidSvg('#4DA3FF').replace(/<\/?svg[^>]*>/g, '') + '</g><g transform="translate(110 22) scale(-.55 .55) translate(-70 0)">' + kidSvg('#FF6B6B').replace(/<\/?svg[^>]*>/g, '') + '</g>' +
    '<path d="M58 40q22-26 44 0" fill="none" stroke="#7A6A5D" stroke-width="2" stroke-dasharray="4 4"/><rect x="72" y="16" width="18" height="8" rx="4" fill="#FFC530" stroke="#C98A00" stroke-width="1.5" transform="rotate(-20 81 20)"/>' +
    [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<circle cx="' + (30 + i * 14) + '" cy="92" r="4.5" fill="' + (i < 5 ? ['#4DA3FF', '#FF6B6B'][i % 2] : '#fff') + '"/>' }).join('') + '</svg>';
