  /* 게임 인물·물건을 three.js 입체 그림으로 바꿈 (2026-12-16). 그림은 fx3d/src/threejs_scenes.html에서 만듦.
     겉 svg의 class·viewBox는 그대로 두어 원래 CSS(크기·움직임·보스 표정 바꾸기)가 그대로 맞음. */
  var IMG3 = function (href, w, h, cls) { return '<image' + (cls ? ' class="' + cls + '"' : '') + ' href="' + href + '" x="0" y="0" width="' + w + '" height="' + h + '"/>' };
  MOLE = '<svg class="mg-msvg" viewBox="0 0 120 120" aria-hidden="true">' + IMG3('{{sp_mole}}', 120, 120) + '</svg>';
  HAMMER = '<svg viewBox="0 0 80 80" aria-hidden="true">' + IMG3('{{sp_hammer}}', 80, 80) + '</svg>';
  ROCKET = '<svg viewBox="0 0 60 110" aria-hidden="true"><path class="mg-flame" d="M22 82q8 26 8 26t8-26Z" fill="#FFB238"/><path class="mg-flame" d="M26 82q4 16 4 16t4-16Z" fill="#FFF3B0"/>' + IMG3('{{sp_rocket}}', 60, 110) + '</svg>';
  ALIEN = '<svg class="mg-asvg" viewBox="0 0 120 90" aria-hidden="true">' + IMG3('{{sp_ufo}}', 120, 90) + '</svg>';
  CANNON = '<svg viewBox="0 0 100 70" aria-hidden="true">' + IMG3('{{sp_cannon}}', 100, 70) + '</svg>';
  var KID3 = { '#4DA3FF': '{{sp_kid_b}}', '#FF6B6B': '{{sp_kid_r}}', '#3DBE6B': '{{sp_kid_g}}', '#F5B82E': '{{sp_kid_y}}' }, kidSvg0 = kidSvg;
  kidSvg = function (c, flip) {   // 모둠 색 네 가지는 입체 그림, 다른 색은 원래 그림
    var k = KID3[String(c).toUpperCase()]; if (!k) return kidSvg0(c, flip);
    return '<svg class="mg-kid" viewBox="0 0 70 100" aria-hidden="true"' + (flip ? ' style="transform:scaleX(-1)"' : '') + '>' + IMG3(k, 70, 100) + '</svg>';
  };
  BOSS_SVG = function (cls) {   // 표정 세 가지: e0 보통 · e1 아야 · e2 빙글 (boss.css가 상태에 따라 하나만 보여 줌)
    return '<svg class="' + (cls || '') + '" viewBox="0 0 200 190" aria-hidden="true"><ellipse cx="100" cy="182" rx="66" ry="7" fill="#000" opacity=".14"/>' +
      IMG3('{{sp_boss0}}', 200, 190, 'mg-boss-e0') + IMG3('{{sp_boss1}}', 200, 190, 'mg-boss-e1') + IMG3('{{sp_boss2}}', 200, 190, 'mg-boss-e2') + '</svg>';
  };
