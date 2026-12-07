  /* 다 같이 보스 물리치기 (2026-12-07, 반 전체·선생님 진행) — games/boss.js */
  GAMES.push({ id: 'boss', pl: [2, 6], two: true, nm: '다 같이 보스 물리치기', de: '반 전체가 모둠 답판에 답을 써요. 선생님이 맞힌 모둠을 누르고 공격! 힘을 모아 보스를 물리쳐요.', how: '모둠 답판에 답을 쓰고 선생님이 맞힌 모둠을 눌러요' });
  GBY.boss = GAMES[GAMES.length - 1];
  var BOSS_SVG = function (cls) {   // 귀여운 보라 괴물(무섭지 않게) — 눈은 보통·아야·빙글 세 가지
    return '<svg class="' + (cls || '') + '" viewBox="0 0 200 190" aria-hidden="true">' +
      '<ellipse cx="100" cy="182" rx="66" ry="7" fill="#000" opacity=".14"/>' +
      '<path d="M34 92q-30-22-26 8 4 22 30 18Z" fill="#7C5CE6"/><path d="M166 92q30-22 26 8-4 22-30 18Z" fill="#7C5CE6"/>' +
      '<path d="M62 40 52 8l24 22ZM138 40l10-32-24 22Z" fill="#FFD166" stroke="#E0A92E" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M100 22c-48 0-74 38-74 86 0 44 30 68 74 68s74-24 74-68c0-48-26-86-74-86Z" fill="#9B7BFF"/>' +
      '<path d="M100 92c-30 0-46 22-46 48 0 22 18 34 46 34s46-12 46-34c0-26-16-48-46-48Z" fill="#DCD0FF"/>' +
      '<path d="M74 118q26 8 52 0M70 136q30 9 60 0M76 154q24 7 48 0" fill="none" stroke="#B9A6F5" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="70" cy="178" rx="18" ry="9" fill="#7C5CE6"/><ellipse cx="130" cy="178" rx="18" ry="9" fill="#7C5CE6"/>' +
      '<ellipse cx="62" cy="62" rx="14" ry="9" fill="#fff" opacity=".35" transform="rotate(-30 62 62)"/>' +
      '<g class="mg-boss-e0"><circle cx="76" cy="74" r="15" fill="#fff"/><circle cx="124" cy="74" r="15" fill="#fff"/><circle cx="79" cy="77" r="8" fill="#2A1B4B"/><circle cx="121" cy="77" r="8" fill="#2A1B4B"/><circle cx="82" cy="73" r="3" fill="#fff"/><circle cx="124" cy="73" r="3" fill="#fff"/></g>' +
      '<g class="mg-boss-e1" fill="none" stroke="#2A1B4B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M66 66l14 9-14 9M134 66l-14 9 14 9"/></g>' +
      '<g class="mg-boss-e2" fill="none" stroke="#2A1B4B" stroke-width="3.5" stroke-linecap="round"><path d="M67 74a9 9 0 1 0 18 0a6 6 0 1 0-12 0a3 3 0 1 0 6 0M115 74a9 9 0 1 0 18 0a6 6 0 1 0-12 0a3 3 0 1 0 6 0"/></g>' +
      '<circle cx="58" cy="96" r="8" fill="#FF8FB8" opacity=".6"/><circle cx="142" cy="96" r="8" fill="#FF8FB8" opacity=".6"/>' +
      '<g class="mg-boss-m0"><path d="M88 96q12 10 24 0" fill="none" stroke="#2A1B4B" stroke-width="4" stroke-linecap="round"/><path d="M104 99l3 6 3-7Z" fill="#fff"/></g>' +
      '<g class="mg-boss-m1"><ellipse cx="100" cy="100" rx="8" ry="6" fill="#2A1B4B"/></g></svg>';
  };
  THUMB.boss = '<svg viewBox="0 0 160 100" aria-hidden="true"><rect width="160" height="100" rx="14" fill="#2B2466"/><circle cx="24" cy="18" r="1.6" fill="#fff"/><circle cx="140" cy="14" r="1.4" fill="#fff"/><circle cx="120" cy="40" r="1.2" fill="#fff"/>' +
    '<rect x="40" y="9" width="80" height="9" rx="4.5" fill="#463E8C"/><rect x="40" y="9" width="50" height="9" rx="4.5" fill="#FF6B6B"/>' +
    '<g transform="translate(52 22) scale(.36)">' + BOSS_SVG().replace(/<\/?svg[^>]*>/g, '') + '</g>' +
    [0, 1, 2, 3].map(function (i) { return '<rect x="' + (12 + i * 37) + '" y="84" width="30" height="11" rx="5" fill="' + ['#4DA3FF', '#FF6B6B', '#3DBE6B', '#F5B82E'][i] + '"/>' }).join('') +
    '<path d="M36 82 62 60M130 82 104 60" stroke="#FFE07A" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 5"/></svg>';
