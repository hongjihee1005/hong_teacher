/* 틀린 그림 찾기 — 거실(2026-12-30 새 디자인): 놀이하는 거실. 엔진은 art_scene.js, 그림과 자리는 art_more.py(설정 scenes/living.py) → art_living.js */
function SDSCENE_living(t, ENG, ART) {
  return ENG(t, { name: '거실', dir: 'art/living/',
    dye: [['sofa', '소파', 3], ['top1', '책 읽는 아이 윗옷', 2, 'k1'], ['bot1', '책 읽는 아이 바지', 2, 'k1'], ['book', '책', 2, 'k1'], ['top2', '곰 인형 안은 아이 윗옷', 2, 'k2'], ['top3', '블록 쌓는 아이 윗옷', 3, 'k3'], ['top4', '그림 그리는 아이 윗옷', 3, 'k4'], ['bot4', '그림 그리는 아이 바지', 2, 'k4']],
    at: [
      { id: 'clock', p: .85, im: { clock: ['벽시계', 2, { sz: .74, mv: 24 }] } }, { id: 'frame', p: .85, im: { frame: ['액자', 3, { sz: .76, mv: -26 }] } }, { id: 'shelf', p: .85, im: { shelf: ['꽃병 선반', 2, { c: { vase: ['꽃병', 1] } }] } },
      { id: 'lamp', p: .85, im: { lamp: ['키 큰 등', 3, { c: { shade: ['등갓', 2] } }] } }, { id: 'plant', p: .85, im: { plant: ['화분', 3, {}] } }, { id: 'bowl', p: .8, im: { bowl: ['어항', 2, {}] } }, { id: 'cush', p: .8, im: { cush: ['방석', 3, { sz: .76, c: { body: ['방석', 3] } }] } },
      { id: 'cat', p: .85, im: { cat: ['고양이', 3, { f: 1, sz: .78 }] } }, { id: 'dog', p: .85, im: { dog: ['강아지', 3, {}] } }, { id: 'stool', p: .8, im: { stool: ['나무 의자', 2, { sz: .76 }] } }, { id: 'slip', p: .8, im: { slip: ['실내화', 2, { f: 1, c: { body: ['실내화', 2] } }] } },
      { id: 'dino', p: .85, im: { dino: ['장난감 공룡', 2, { f: 1, sz: .76, c: { body: ['장난감 공룡', 2] } }] } }, { id: 'train', p: .8, im: { train: ['장난감 기차', 2, { f: 1, sz: .74 }] } }, { id: 'ball', p: .8, im: { ball: ['공', 2, { f: 1, sz: .72 }] } }, { id: 'car', p: .8, im: { car: ['장난감 자동차', 2, { f: 1, sz: .74, c: { body: ['장난감 자동차', 2] } }] } }, { id: 'wool', p: .8, im: { wool: ['털실 바구니', 3, { f: 1, sz: .78 }] } }
    ] }, ART);
}
if (typeof module !== 'undefined') module.exports = SDSCENE_living;
