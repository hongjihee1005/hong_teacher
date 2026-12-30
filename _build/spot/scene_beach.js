/* 틀린 그림 찾기 — 여름 바닷가(2026-12-30 새 디자인): 파라솔 아래 바닷가. 엔진은 art_scene.js, 그림과 자리는 art_more.py(설정 scenes/beach.py) → art_beach.js */
function SDSCENE_beach(t, ENG, ART) {
  return ENG(t, { name: '여름 바닷가', dir: 'art/beach/',
    dye: [['top1', '모래성 만드는 아이 윗옷', 3, 'k1'], ['bot1', '모래성 만드는 아이 바지', 2, 'k1'], ['top2', '삽을 든 아이 윗옷', 3, 'k2'], ['bot2', '삽을 든 아이 바지', 2, 'k2'], ['top3', '단발머리 아이 윗옷', 3, 'k3'], ['bot3', '단발머리 아이 치마', 2, 'k3'], ['top4', '수박 먹는 아이 윗옷', 3, 'k4'], ['bot4', '수박 먹는 아이 바지', 2, 'k4'], ['para', '파라솔', 3]],
    at: [
      { id: 'gull1', p: .7, im: { gull1: ['왼쪽 갈매기', 2, { f: 1, sz: .68 }] } }, { id: 'gull2', p: .7, im: { gull2: ['오른쪽 갈매기', 2, { f: 1, mv: -26 }] } }, { id: 'plane', p: .7, im: { plane: ['비행기', 2, { f: 1, sz: 1.35 }] } },
      { id: 'sail', p: .75, im: { sail: ['돛단배', 1, { sz: 1.6, mv: 30 }] } }, { id: 'boat', p: .75, im: { boat: ['빨간 배', 1, { f: 1, mv: -30 }] } },
      { id: 'cool', p: .8, im: { cool: ['얼음 상자', 2, {}] } }, { id: 'pail', p: .85, im: { pail: ['양동이', 2, { sz: .72, c: { body: ['양동이', 2] } }] } }, { id: 'dog', p: .85, im: { dog: ['강아지', 3, { f: 1, sz: .78, c: { collar: ['강아지 목걸이', 1] } }] } },
      { id: 'star', p: .8, im: { star: ['불가사리', 1, { sz: 1.5, c: { body: ['불가사리', 1] } }] } }, { id: 'crab', p: .8, im: { crab: ['게', 1, { sz: 1.35 }] } }, { id: 'flip', p: .8, im: { flip: ['슬리퍼', 2, { f: 1, c: { body: ['슬리퍼', 2] } }] } }, { id: 'melon', p: .8, im: { melon: ['수박', 1, { sz: 1.3 }] } },
      { id: 'turtle', p: .8, im: { turtle: ['거북', 2, { f: 1, sz: .72 }] } }, { id: 'shell', p: .8, im: { shell: ['소라 껍데기', 1, {}] } }, { id: 'ring', p: .8, im: { ring: ['튜브', 3, { sz: .74, c: { body: ['튜브', 3] } }] } }, { id: 'ball', p: .8, im: { ball: ['비치볼', 2, { f: 1, sz: .72 }] } }
    ] }, ART);
}
if (typeof module !== 'undefined') module.exports = SDSCENE_beach;
