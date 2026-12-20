// 사이트용 자료 만들기: node gen_site.js <OUTDIR>
// 달마다 _build/craft/mNN_mon.js(그림 + 작품 등록)를 만들고, 쓰인 글자 목록을 OUTDIR/glyphs.txt에 적는다.
const fs = require('fs'), path = require('path');
const { mk, page, rect } = require('./lib');
const M = require('./months'), S = require('./sets');
const out = process.argv[2];
const ACT = ['', '색칠하고 굵은 선을 따라 오려요', '큰 조각을 굵은 선 따라 오려 붙여요', '모양 선을 따라 오려 붙여요', '내가 그린 조각을 더해 꾸며요', '용수철과 받침으로 입체를 더해요', '열리는 창문과 여러 재료를 더해요'];

// 작품 설명(3학년 기준) — 학년별 설명은 아래 grade()가 만든다
const INFO = {
  m3: { id: 'bagcard', ico: '🎒', kind: '접는 카드', sum: '책가방 모양 카드 뒤에 나를 소개해요', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['책가방 조각을 오려 가운데 점선을 뒤로 접어요.', '뒷면 칸에 내 이름과 좋아하는 것을 써요.', '꾸미기 조각을 책가방 앞에 붙여요.'], tip: '손잡이 고리 안쪽은 오리지 않아도 괜찮아요.' },
  s3: { id: 'letter3', ico: '✉️', kind: '편지 세트', sum: '봉투·편지지·꾸미기 조각으로 첫 편지를 보내요', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['편지지에 새 선생님이나 친구에게 첫인사를 써요.', '봉투를 오려 양옆 날개, 아래 날개 차례로 접고 아래 날개에 풀칠해요.', '편지를 접어 넣고 스티커 조각으로 봉투를 붙여요.'], tip: '편지지는 세 번 접으면 봉투에 쏙 들어가요.' },
  m4: { id: 'sprout', ico: '🌱', kind: '당기는 카드', sum: '띠를 당기면 화분에서 새싹이 쑥 올라와요', mats: ['색연필이나 사인펜', '가위', '풀', '칼(선생님)'], steps: ['화분 테두리의 칼집 선을 선생님이 잘라 줘요.', '새싹 띠를 화분 뒤에서 칼집으로 끼워 올려요.', '띠 아래 ▼ 칸을 잡고 내렸다 올렸다 해 봐요.'], tip: '화분을 다른 종이에 붙일 때는 칼집 둘레에 풀을 바르지 않아요.' },
  s4: { id: 'flowerband', ico: '🌸', kind: '머리띠', sum: '봄꽃과 나비를 붙인 머리띠를 만들어 써요', mats: ['색연필이나 사인펜', '가위', '풀', '스테이플러(선생님)'], steps: ['머리띠 두 줄을 오려 끝을 이어 붙여요.', '머리 둘레에 맞춰 대 보고 끝을 풀칠해 고리를 만들어요. 길이가 모자라면 종이띠를 더 이어 붙여요.', '꽃과 나비 조각을 머리띠 위에 붙여요.'], tip: '머리 둘레는 친구가 대 주면 쉽게 맞출 수 있어요.' },
  m5: { id: 'carnation', ico: '💐', kind: '접는 카드', sum: '어버이날에 드리는 카네이션 카드', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['카드를 오려 가운데 점선을 접어요.', '뒷면에 고마운 마음을 써요.', '작은 카네이션은 따로 오려 가슴에 달아 드려요.'], tip: '작은 카네이션 뒤에 양면테이프를 붙이면 옷에 달기 좋아요.' },
  s5: { id: 'coupon', ico: '🎟️', kind: '쿠폰북', sum: '어버이날에 드리는 효도 쿠폰과 쿠폰 봉투', mats: ['색연필이나 사인펜', '가위', '풀', '스테이플러'], steps: ['쿠폰 6장과 표지·뒤표지를 오려요.', '표지, 쿠폰, 뒤표지 순서로 겹쳐 왼쪽을 스테이플러로 찍어요.', '봉투를 접어 만들고 쿠폰북을 넣어 드려요.'], tip: '쿠폰은 쓰신 날을 적어 두면 추억이 돼요.' },
  m6: { id: 'fan', ico: '🪭', kind: '부채', sum: '여름을 시원하게 보내는 둥근 부채', mats: ['색연필이나 사인펜', '가위', '풀', '두꺼운 종이'], steps: ['부채 앞면과 손잡이를 오려요.', '손잡이 윗부분을 부채 뒤에 풀칠해 붙여요.', '두꺼운 종이를 뒤에 덧대면 더 튼튼해요.'], tip: '아이스크림 막대를 손잡이로 써도 좋아요.' },
  s6: { id: 'mobile', ico: '🐳', kind: '모빌', sum: '바다 친구들을 실에 매달아 교실에 걸어요', mats: ['색연필이나 사인펜', '가위', '실', '펀치'], steps: ['바다 친구와 걸이 막대를 오려요.', '점선 동그라미에 구멍을 뚫어요.', '걸이 막대 두 장의 가운데 굵은 선을 오리고 서로 끼워 십자로 만든 뒤 실로 친구들을 매달아요.'], tip: '실 길이를 서로 다르게 하면 더 예뻐요.' },
  m7: { id: 'melon', ico: '🍉', kind: '접는 카드', sum: '반으로 접으면 수박 한 조각, 뒤에는 방학 계획', mats: ['색연필이나 사인펜', '가위'], steps: ['동그라미를 따라 오려요.', '가운데 점선을 뒤로 접어 수박 한 조각을 만들어요.', '뒷면에 여름 방학 계획을 써요.'], tip: '수박씨를 더 그려 넣어도 좋아요.' },
  s7: { id: 'diary', ico: '📔', kind: '미니북', sum: '반으로 접어 만드는 여름 방학 그림일기 책', mats: ['색연필이나 사인펜', '가위', '스테이플러'], steps: ['표지와 속지를 오려요.', '표지를 반으로 접고, 속지 네 장을 차례로 겹쳐 표지 안에 넣어요.', '표지 접는 선을 따라 스테이플러로 찍어 책을 만들어요.'], tip: '방학 동안 하루에 한 쪽씩 채워 봐요.' },
  m9: { id: 'applebasket', ico: '🍎', kind: '주머니 카드', sum: '고마운 일을 사과에 적어 바구니에 쏙', mats: ['색연필이나 사인펜', '가위', '풀', '도화지'], steps: ['사과 카드와 바구니를 오려요.', '바구니 날개에 풀칠해 도화지에 붙여 주머니를 만들어요.', '사과에 고마운 일을 적어 바구니에 넣어요.'], tip: '바구니 윗부분은 풀칠하지 않아야 사과가 들어가요.' },
  s9: { id: 'scarecrow', ico: '🌾', kind: '세우는 작품', sum: '허수아비를 세우고 들판과 참새를 꾸며요', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['허수아비와 받침을 오려요.', '받침을 반으로 접어 허수아비 뒤에 붙여 세워요.', '들판 띠를 세우고 참새와 잠자리를 붙여 꾸며요.'], tip: '받침 날개를 넓게 펴면 더 잘 서요.' },
  m10: { id: 'hangulflag', ico: '🔤', kind: '가랜드', sum: '한글 자음 깃발을 이어 교실을 꾸며요', mats: ['색연필이나 사인펜', '가위', '풀', '끈'], steps: ['깃발을 오려요.', '윗날개를 뒤로 접어 끈을 끼우고 풀칠해요.', '깃발을 이어 교실에 걸어요.'], tip: '반 친구들 깃발을 이어 붙이면 긴 가랜드가 돼요.' },
  s10: { id: 'mooncard', ico: '🌕', kind: '접는 카드', sum: '둥근 달 카드에 소원을 적고 차례상을 꾸며요', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['두 동그라미를 이어진 채로 한 번에 오려요.', '가운데를 접어 달 카드를 만들고 안쪽에 소원을 써요.', '차례상 위에 음식 조각을 올려 붙여요.'], tip: '송편 조각에 좋아하는 색을 칠해 봐요.' },
  m11: { id: 'hedgehog', ico: '🦔', kind: '붙여 꾸미기', sum: '고슴도치 등에 낙엽 옷을 입혀요', mats: ['색연필이나 사인펜', '가위', '풀', '주운 낙엽(있으면)'], steps: ['고슴도치와 낙엽 조각을 오려요.', '고슴도치 등에 풀칠해요.', '낙엽 조각이나 주운 낙엽을 겹쳐 붙여요.'], tip: '진짜 낙엽은 책 사이에 하루 끼워 두면 잘 붙어요.' },
  s11: { id: 'kimchi', ico: '🥬', kind: '펼치기 책', sum: '배춧잎을 들추면 김장 순서가 나와요', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['배추 밑판과 배춧잎·재료 조각을 오려요.', '풀칠 자리에 배춧잎 윗부분만 붙여 들출 수 있게 해요.', '잎을 들추며 김장 순서를 이야기하고 재료 조각을 붙여요.'], tip: '집에서 김장하는 모습을 그려 넣어도 좋아요.' },
  s12a: { id: 'ornament', ico: '🎄', kind: '장식', sum: '동그란 장식을 오려 트리나 창문에 걸어요', mats: ['색연필이나 사인펜', '가위', '리본이나 실', '펀치'], steps: ['장식과 매다는 종이 띠를 오려요.', '맨 위 점선 동그라미에 구멍을 뚫어요.', '종이 띠나 리본을 구멍에 꿰어 트리나 창문에 걸어요.'], tip: '두꺼운 종이에 붙여 오리면 오래 걸 수 있어요.' },
  s12b: { id: 'santaletter', ico: '🎅', kind: '편지 세트', sum: '산타에게 보내는 봉투·편지지·스티커', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['편지지에 올해 잘한 일과 받고 싶은 선물을 써요.', '봉투를 오려 날개를 차례로 접고 아래 날개에 풀칠해요.', '편지를 넣고 스티커로 봉투를 붙여요.'], tip: '스티커 조각으로 편지지도 꾸며요.' },
  m1: { id: 'bokpouch', ico: '🧧', kind: '붙여 꾸미기', sum: '복주머니 뒤에 새해 다짐과 덕담을 적어요', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['복주머니와 덕담 쪽지를 오려요.', '쪽지에 새해 다짐과 덕담을 써요.', '쪽지 윗날개에 풀칠해 복주머니 뒤에 붙여요.'], tip: '설날에 가족에게 드리면 좋아요.' },
  s1: { id: 'sebaedon', ico: '🎐', kind: '봉투 세트', sum: '색동 세뱃돈 봉투와 덕담 카드', mats: ['색연필이나 사인펜', '가위', '풀'], steps: ['봉투 두 개와 덕담 카드를 오려요.', '봉투 날개를 접어 붙이고 덕담 카드를 써서 넣어요.', '매듭 스티커로 봉투를 닫아요.'], tip: '위 날개는 풀칠하지 않고 끼워서 닫아요.' },
};
const PAGES = { m3: ['m3', 's3'], m4: ['m4', 's4'], m5: ['m5', 's5'], m6: ['m6', 's6'], m7: ['m7', 's7'], m9: ['m9', 's9'], m10: ['m10', 's10'], m11: ['m11', 's11'], m12: ['s12a', 's12b'], m1: ['m1', 's1'] };
const MON = { m3: 3, m4: 4, m5: 5, m6: 6, m7: 7, m9: 9, m10: 10, m11: 11, m12: 12, m1: 1 };

function grade(key, d, I, G, nPages) {
  if (d.gx && d.gx[G] && d.gx[G].info) { const x = d.gx[G].info; return { time: x.time, does: x.does.slice(), mats: x.mats.slice(), steps: x.steps.slice(), tip: x.tip + (key === 's4' && !/종이띠를 더/.test(x.tip) ? ' 머리띠가 짧으면 종이띠를 더 이어 붙여요.' : ''), act: d.gx[G].act, np: nPages }; }
  const pre = G <= 2 ? ['그림에 색칠해요.', '조각은 그림 둘레 굵은 선을 따라 오려요.'] : ['그림에 색칠해요.', '굵은 선을 따라 조각을 오려요.'];
  const post = G === 4 ? ['겹쳐 붙이기 조각은 큰 조각 위에 작은 조각을 차례로 겹쳐 도톰하게 붙여요.', '더하기 조각 쪽 빈 조각에 직접 그림을 그려 오려 붙여요.']
    : G === 5 ? ['세우기 조각은 아래 날개 두 칸을 접어 풀칠하고 작품 위에 세워 붙여요.', '튀어나오는 칸이 있으면 두 굵은 선을 자르고 접는 선을 반대로 접어 넣어 튀어나오게 해요.', '더하기 조각 쪽 용수철 띠와 세움 받침으로 입체를 더해요.']
    : G === 6 ? ['창문 칸은 선생님이 칼로 세 변을 잘라 주면 열어서 안에 그림이나 글을 넣어요.', '밀고 당기는 띠는 칼집(선생님)에 끼워 움직이게 해요.', '점선 동그라미 자리에 털실·단추·리본 같은 재료를 붙여요.'] : [];
  const does = G === 1 ? ['색칠', '굵은 선 오리기'] : G === 2 ? ['색칠', '큰 조각 오려 붙이기'] : ['색칠', '모양 따라 오리기', I.kind];
  if (G >= 4) does.push('겹쳐 붙이기'); if (G >= 5) does.push('세우기·튀어나오게'); if (G >= 6) does.push('칼집 창문', '여러 재료');
  const mats = I.mats.slice(); if (G >= 6) mats.push('털실·단추·리본 같은 재료', '칼(선생님)');
  return { time: G <= 3 ? '40분' : '80분(2차시)', does, mats, steps: pre.concat(I.steps, post), tip: I.tip + (key === 's4' ? ' 머리띠가 짧으면 종이띠를 더 이어 붙여요.' : '') + (G <= 2 ? ' 그림 둘레의 둥근 굵은 선만 따라 오려도 돼요.' : ''), act: BG.ACT[G], np: nPages };
}

function svgFix(s, cls) {
  return s.replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">', `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297">`)
    .replace(/font-family="Jua"/g, 'font-family="HJ Mon Jua"').replace(/font-family="NanumGothic"/g, 'font-family="HJ Mon Gothic"')
    .replace(/id="hatch"/g, 'id="hjmh"').replace(/url\(#hatch\)/g, 'url(#hjmh)').replace(/id="fan"/g, 'id="hjmfan"').replace(/url\(#fan\)/g, 'url(#hjmfan)').replace(/id="cv"/g, 'id="hjmcv"').replace(/url\(#cv\)/g, 'url(#hjmcv)')
    .replace('계절·행사 만들기 예시', '계절·행사 만들기');
}
const BG = require('./buildgraded_lib');
const glyphs = new Set();
for (const [pg, keys] of Object.entries(PAGES)) {
  let js = `/* ${MON[pg]}월 월별 도안 — 자동으로 만든 파일, 직접 고치지 마세요. 원본 _build/craft/monthly/(lib.js·months.js·sets.js), 만들기 node _build/craft/monthly/gen_site.js */\n(function () {\nvar C = window.CR;\n`;
  for (const key of keys) {
    const d = M[key] || S[key], I = INFO[key];
    const data = { color: {}, bw: {}, info: {} };
    for (let G = 1; G <= 6; G++) {
      const pages = BG.pagesFor(key, d, G);
      for (const bw of [false, true]) {
        data[bw ? 'bw' : 'color'][G] = pages.map((p, i) => {
          const g = mk(bw, G);
          const svg = svgFix(BG.renderPage(g, d, G, p, i, pages.length), 'cr-sheet');
          svg.replace(/>([^<]+)</g, (m, t) => { for (const ch of t) glyphs.add(ch); return m; });
          return svg;
        });
      }
      data.info[G] = grade(key, d, I, G, pages.length);
    }
    // 완성 예시 그림(작품 카드·왼쪽 예시)은 고른 학년의 첫 쪽 컬러 그림
    js += `(function () { var D = ${JSON.stringify(data)}, L = {};\n`;
    js += `for (var g = 1; g <= 6; g++) (function (g) { L[g] = function () { var i = D.info[g]; return { time: i.time, does: i.does, mats: i.mats, steps: i.steps, tip: i.tip, act: i.act, pages: D[C.mode === 'color' ? 'color' : 'bw'][g], done: D.color[g][0].replace('class="cr-sheet"', 'class="cr-done"'), pg1: true }; }; })(g);\n`;
    js += `C.add({ month: ${MON[pg]}, id: ${JSON.stringify(I.id)}, name: ${JSON.stringify(d.title)}, kind: ${JSON.stringify(I.kind)}, ico: ${JSON.stringify(I.ico)}, sum: ${JSON.stringify(I.sum)}, noBand: true, L: L });\n})();\n`;
  }
  js += '})();\n';
  fs.writeFileSync(path.join(out, `${pg}_mon.js`), js);
  console.log(pg, (js.length / 1024 / 1024).toFixed(2) + 'MB');
}
// 머리 띠·글자에 쓰이는 고정 글자도 넣기
'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,·:!?()~-_ /▲▼◀▶①②③'.split('').forEach(c => glyphs.add(c));
fs.writeFileSync(path.join(out, 'glyphs.txt'), [...glyphs].join(''));
