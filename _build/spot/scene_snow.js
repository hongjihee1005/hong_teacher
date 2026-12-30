/* 틀린 그림 찾기 — 겨울 마을(2026-12-30 새 디자인): 눈사람 만드는 마을. 엔진은 art_scene.js, 그림과 자리는 art_more.py(설정 scenes/snow.py) → art_snow.js */
function SDSCENE_snow(t, ENG, ART) {
  return ENG(t, { name: '겨울 마을', dir: 'art/snow/',
    dye: [['top1', '무릎 꿇은 아이 윗옷', 3, 'k1'], ['bot1', '무릎 꿇은 아이 바지', 2, 'k1'], ['top2', '눈사람 만지는 아이 윗옷', 3, 'k2'], ['bot2', '눈사람 만지는 아이 바지', 2, 'k2'], ['mitt', '눈사람 만지는 아이 장갑', 1, 'k2'], ['top3', '눈덩이 굴리는 아이 윗옷', 3, 'k3'], ['top4', '손 흔드는 아이 윗옷', 3, 'k4'], ['bot4', '손 흔드는 아이 바지', 2, 'k4']],
    at: [
      { id: 'mag1', p: .75, im: { mag1: ['왼쪽 까치', 2, { f: 1, sz: .7 }] } }, { id: 'mag2', p: .75, im: { mag2: ['오른쪽 까치', 2, { f: 1, mv: -24 }] } }, { id: 'bal', p: .8, im: { bal: ['열기구', 2, { sz: .72, mv: 24, c: { body: ['열기구', 2] } }] } },
      { id: 'jar', p: .8, im: { jar: ['항아리', 2, {}] } }, { id: 'sled', p: .85, im: { sled: ['썰매', 3, { c: { seat: ['썰매 앉는 자리', 1] } }] } }, { id: 'tree', p: .8, im: { tree: ['작은 나무', 2, { sz: .76 }] } },
      { id: 'dog', p: .85, im: { dog: ['강아지', 3, { f: 1, c: { scarf: ['강아지 목도리', 1] } }] } }, { id: 'bask', p: .8, im: { bask: ['고구마 바구니', 3, {}] } }, { id: 'bird', p: .75, im: { bird: ['빨간 새', 1, {}] } },
      { id: 'sq', p: .8, im: { sq: ['다람쥐', 2, { f: 1 }] } }, { id: 'rab', p: .8, im: { rab: ['토끼', 2, { f: 1 }] } }, { id: 'shov', p: .8, im: { shov: ['눈삽', 2, { f: 1, c: { body: ['눈삽', 2] } }] } }, { id: 'skate', p: .8, im: { skate: ['스케이트', 2, { c: { body: ['스케이트', 2] } }] } },
      { id: 'hat', p: .8, im: { hat: ['털모자', 2, { c: { body: ['털모자', 2] } }] } }, { id: 'lamp', p: .8, im: { lamp: ['등불', 2, {}] } }, { id: 'cone', p: .75, im: { cone: ['솔방울', 1, {}] } }
    ] }, ART);
}
if (typeof module !== 'undefined') module.exports = SDSCENE_snow;
