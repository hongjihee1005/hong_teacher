/* 틀린 그림 찾기 — 식물 베란다(2026-12-30 새 디자인): 식물을 돌보는 베란다. 엔진은 art_scene.js, 그림과 자리는 art_more.py(설정 scenes/balcony.py) → art_balcony.js */
function SDSCENE_balcony(t, ENG, ART) {
  return ENG(t, { name: '식물 베란다', dir: 'art/balcony/',
    dye: [['top1', '물 주는 아이 윗옷', 3, 'k1'], ['bot1', '물 주는 아이 바지', 3, 'k1'], ['can', '물 주는 아이 물뿌리개', 2, 'k1'], ['top2', '모종삽 든 아이 윗옷', 3, 'k2'], ['bot2', '모종삽 든 아이 바지', 2, 'k2'], ['top3', '화분 든 아이 윗옷', 2, 'k3'], ['top4', '돋보기 든 아이 윗옷', 3, 'k4'], ['bot4', '돋보기 든 아이 바지', 2, 'k4'], ['pot', '큰 화분', 2]],
    at: [
      { id: 'plane', p: .75, im: { plane: ['비행기', 2, { f: 1, sz: .7 }] } }, { id: 'bird', p: .7, im: { bird: ['새', 1, { f: 1, sz: 1.5 }] } }, { id: 'cact', p: .8, im: { cact: ['선인장', 1, { c: { pot: ['선인장 화분', 1] } }] } }, { id: 'bott', p: .8, im: { bott: ['유리병', 1, { c: { body: ['유리병', 1] } }] } }, { id: 'viol', p: .8, im: { viol: ['탁자 위 꽃 화분', 2, { c: { head: ['탁자 위 꽃', 1] } }] } },
      { id: 'tul', p: .85, im: { tul: ['튤립 화분', 3, { sz: .8, c: { head: ['튤립', 2] } }] } }, { id: 'carr', p: .8, im: { carr: ['당근 상자', 3, { f: 1, sz: .78 }] } }, { id: 'spray', p: .8, im: { spray: ['분무기', 2, { f: 1, sz: .74, c: { body: ['분무기', 1] } }] } }, { id: 'glov', p: .8, im: { glov: ['장갑', 1, { f: 1, c: { body: ['장갑', 1] } }] } }, { id: 'frog', p: .8, im: { frog: ['개구리', 1, { f: 1, sz: 1.35 }] } },
      { id: 'dog', p: .85, im: { dog: ['강아지', 3, { c: { collar: ['강아지 목걸이', 1] } }] } }, { id: 'cat', p: .85, im: { cat: ['고양이', 3, { f: 1, sz: .8 }] } }, { id: 'pail', p: .8, im: { pail: ['양동이', 2, { sz: .74, c: { body: ['양동이', 2] } }] } }, { id: 'tom', p: .8, im: { tom: ['방울토마토 화분', 2, { sz: .78 }] } }, { id: 'sun', p: .85, im: { sun: ['해바라기 화분', 3, { sz: .78, c: { pot: ['해바라기 화분', 1] } }] } },
      { id: 'turtle', p: .8, im: { turtle: ['거북', 2, { f: 1, sz: .74 }] } }, { id: 'can', p: .8, im: { can: ['바닥의 물뿌리개', 2, { f: 1, sz: .76, c: { body: ['바닥의 물뿌리개', 2] } }] } }, { id: 'pot', p: .8, im: { pot: ['쓰러진 화분', 2, { f: 1, sz: .74 }] } }
    ] }, ART);
}
if (typeof module !== 'undefined') module.exports = SDSCENE_balcony;
