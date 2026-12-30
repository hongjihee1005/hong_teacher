/* 틀린 그림 찾기 — 부엌(2026-12-30 새 디자인): 반죽하는 부엌. 엔진은 art_scene.js, 그림과 자리는 art_more.py(설정 scenes/kitchen.py) → art_kitchen.js */
function SDSCENE_kitchen(t, ENG, ART) {
  return ENG(t, { name: '부엌', dir: 'art/kitchen/',
    dye: [['top1', '반죽 미는 아이 윗옷', 3, 'k1'], ['top2', '그릇 젓는 아이 윗옷', 3, 'k2'], ['top3', '토마토 든 아이 윗옷', 3, 'k3'], ['tomato', '토마토', 1, 'k3'], ['top4', '접시 든 아이 윗옷', 2, 'k4'], ['bot4', '접시 든 아이 바지', 2, 'k4']],
    at: [
      { id: 'magr', p: .8, im: { magr: ['동그란 자석', 1, { sz: 1.6, mv: -10 }] } }, { id: 'mags', p: .8, im: { mags: ['별 자석', 1, { sz: 1.6 }] } }, { id: 'pot', p: .8, im: { pot: ['냄비', 2, {}] } },
      { id: 'gbot', p: .8, im: { gbot: ['유리병', 2, { c: { body: ['유리병', 2] } }] } }, { id: 'tea', p: .8, im: { tea: ['찻주전자', 2, { c: { body: ['찻주전자', 2] } }] } }, { id: 'plant', p: .8, im: { plant: ['작은 화분', 2, { sz: .74 }] } },
      { id: 'milk', p: .85, im: { milk: ['우유갑', 3, { c: { body: ['우유갑', 3] } }] } }, { id: 'board', p: .8, im: { board: ['당근 놓인 도마', 2, {}] } }, { id: 'eggs', p: .8, im: { eggs: ['달걀 바구니', 2, {}] } }, { id: 'lemon', p: .8, im: { lemon: ['레몬', 1, { sz: .68, mv: 18 }] } }, { id: 'pep', p: .8, im: { pep: ['피망', 2, { sz: .72, c: { body: ['피망', 1] } }] } },
      { id: 'cat', p: .85, im: { cat: ['고양이', 3, {}] } }, { id: 'stool', p: .85, im: { stool: ['발판', 3, { c: { body: ['발판', 3] } }] } }, { id: 'cabb', p: .85, im: { cabb: ['양배추 바구니', 3, { sz: .8 }] } }, { id: 'pail', p: .85, im: { pail: ['양동이', 3, { f: 1, sz: .78, c: { body: ['양동이', 3] } }] } }, { id: 'dog', p: .85, im: { dog: ['강아지', 3, { f: 1, sz: .8, c: { collar: ['강아지 목걸이', 1] } }] } }, { id: 'melon', p: .85, im: { melon: ['수박', 3, { sz: .78 }] } }, { id: 'pump', p: .85, im: { pump: ['호박', 3, { sz: .78 }] } }
    ] }, ART);
}
if (typeof module !== 'undefined') module.exports = SDSCENE_kitchen;
