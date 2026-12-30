/* 틀린 그림 찾기 — 동물 농장(2026-12-30 새 디자인): 양과 송아지가 있는 농장. 엔진은 art_scene.js, 그림과 자리는 art_more.py(설정 scenes/farm.py) → art_farm.js */
function SDSCENE_farm(t, ENG, ART) {
  return ENG(t, { name: '동물 농장', dir: 'art/farm/',
    dye: [['top1', '풀 주는 아이 윗옷', 3, 'k1'], ['bot1', '풀 주는 아이 바지', 2, 'k1'], ['dung', '우유병 든 아이 멜빵바지', 3, 'k2'], ['boot2', '우유병 든 아이 장화', 2, 'k2'], ['top3', '갈퀴 든 아이 윗옷', 3, 'k3'], ['bot3', '갈퀴 든 아이 바지', 2, 'k3'], ['top4', '송아지 쓰다듬는 아이 윗옷', 3, 'k4'], ['bot4', '송아지 쓰다듬는 아이 바지', 2, 'k4']],
    at: [
      { id: 'sp1', p: .7, im: { sp1: ['왼쪽 까치', 2, { f: 1, sz: 1.35 }] } }, { id: 'sp2', p: .7, im: { sp2: ['오른쪽 까치', 2, { f: 1, sz: 1.35 }] } }, { id: 'bal', p: .8, im: { bal: ['열기구', 2, { sz: .72, mv: -26, c: { body: ['열기구', 2] } }] } },
      { id: 'hay', p: .8, im: { hay: ['건초 더미', 2, {}] } }, { id: 'crate', p: .8, im: { crate: ['사과 상자', 2, {}] } },
      { id: 'pig', p: .85, im: { pig: ['돼지', 3, { f: 1, sz: .78 }] } }, { id: 'hen', p: .85, im: { hen: ['닭', 3, { f: 1, sz: .76 }] } }, { id: 'dog', p: .85, im: { dog: ['강아지', 3, { f: 1, sz: .78 }] } }, { id: 'pail', p: .8, im: { pail: ['양동이', 2, { sz: .74, c: { body: ['양동이', 2] } }] } }, { id: 'trac', p: .8, im: { trac: ['장난감 트랙터', 2, { f: 1, sz: .76, c: { body: ['장난감 트랙터', 2] } }] } },
      { id: 'milk', p: .85, im: { milk: ['우유통', 3, { sz: .8 }] } }, { id: 'chick', p: .8, im: { chick: ['병아리', 1, { f: 1, sz: 1.4 }] } }, { id: 'duck', p: .8, im: { duck: ['오리', 2, { f: 1, sz: .76 }] } }, { id: 'cat', p: .85, im: { cat: ['고양이', 3, { f: 1, sz: .78 }] } }, { id: 'eggs', p: .8, im: { eggs: ['달걀 바구니', 2, { sz: .76 }] } }
    ] }, ART);
}
if (typeof module !== 'undefined') module.exports = SDSCENE_farm;
