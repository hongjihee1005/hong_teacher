/* 틀린 그림 찾기 — 가을 들판(2026-12-30 새 디자인): 감나무 옆 들판. 엔진은 art_scene.js, 그림과 자리는 art_more.py(설정 scenes/field.py) → art_field.js */
function SDSCENE_field(t, ENG, ART) {
  return ENG(t, { name: '가을 들판', dir: 'art/field/',
    dye: [['top1', '고구마 캐는 아이 윗옷', 3, 'k1'], ['bot1', '고구마 캐는 아이 바지', 2, 'k1'], ['top2', '사과 든 아이 윗옷', 3, 'k2'], ['bot2', '사과 든 아이 바지', 3, 'k2'], ['top3', '잠자리채 든 아이 윗옷', 3, 'k3'], ['bot3', '잠자리채 든 아이 바지', 3, 'k3'], ['top4', '쪼그려 앉은 아이 윗옷', 3, 'k4'], ['bot4', '쪼그려 앉은 아이 바지', 2, 'k4'], ['apple', '사과', 1, 'k2']],
    at: [
      { id: 'goose1', p: .75, im: { goose1: ['왼쪽 기러기', 2, { f: 1, sz: .7 }] } }, { id: 'goose2', p: .7, im: { goose2: ['오른쪽 기러기', 2, { f: 1, sz: 1.35 }] } }, { id: 'dfly', p: .75, im: { dfly: ['잠자리', 2, { f: 1, mv: 26 }] } },
      { id: 'crow', p: .85, im: { crow: ['허수아비', 2, { c: { coat: ['허수아비 옷', 1] } }] } }, { id: 'pers', p: .8, im: { pers: ['감 바구니', 2, { sz: .75 }] } }, { id: 'cart', p: .8, im: { cart: ['손수레', 2, { f: 1, sz: .74, c: { box: ['손수레의 상자', 1] } }] } },
      { id: 'pump', p: .85, im: { pump: ['호박', 3, { sz: .76, c: { body: ['호박', 3] } }] } }, { id: 'can', p: .8, im: { can: ['물뿌리개', 2, { f: 1, sz: .76, c: { body: ['물뿌리개', 2] } }] } }, { id: 'mush', p: .75, im: { mush: ['버섯', 2, { f: 1, sz: .72, c: { cap: ['버섯 갓', 1] } }] } },
      { id: 'hat', p: .8, im: { hat: ['밀짚모자', 2, { f: 1, sz: .74, c: { band: ['밀짚모자 띠', 1] } }] } }, { id: 'dog', p: .85, im: { dog: ['강아지', 3, { f: 1, sz: .78, c: { collar: ['강아지 목걸이', 1] } }] } }, { id: 'sq', p: .8, im: { sq: ['다람쥐', 2, { f: 1, sz: .74 }] } }, { id: 'rab', p: .8, im: { rab: ['토끼', 2, { f: 1, sz: .74 }] } },
      { id: 'nut', p: .8, im: { nut: ['밤송이', 2, { sz: .72 }] } }, { id: 'leaf', p: .75, im: { leaf: ['단풍잎', 1, { sz: .68 }] } }
    ] }, ART);
}
if (typeof module !== 'undefined') module.exports = SDSCENE_field;
