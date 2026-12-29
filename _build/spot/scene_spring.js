/* 틀린 그림 찾기 — 봄 동산(2026-12-29 새 디자인): 벚꽃 나무 아래 소풍. 엔진은 art_scene.js, 그림과 자리는 art_spring.py → art_spring.js */
function SDSPRING(t, ENG, ART) {
  return ENG(t, { name: '봄 동산', dir: 'art/spring/',
    dye: [['top1', '안경 쓴 아이 윗옷', 3, 'k1'], ['bot1', '안경 쓴 아이 바지', 3, 'k1'], ['top2', '양 갈래 머리 아이 겉옷', 3, 'k2'], ['bot2', '양 갈래 머리 아이 치마', 2, 'k2'], ['top3', '주스 든 아이 윗옷', 2, 'k3'], ['bot3', '주스 든 아이 바지', 2, 'k3'], ['top4', '주먹밥 먹는 아이 윗옷', 3, 'k4'], ['bot4', '주먹밥 먹는 아이 바지', 1, 'k4'], ['box', '김밥 통', 2], ['bask', '바구니', 3]],
    at: [
      { id: 'kite', p: .8, im: { kite: ['연', 2, { sz: .7, mv: 32, c: { top: ['연의 위쪽 색', 1], low: ['연의 아래쪽 색', 1] } }] } },
      { id: 'sw1', p: .6, im: { sw1: ['위쪽 제비', 1, { f: 1, sz: 1.45 }] } }, { id: 'sw2', p: .6, g: 'sw1', im: { sw2: ['아래쪽 제비', 1, { f: 1 }] } },
      { id: 'mag', p: .75, im: { magpie: ['까치', 2, {}] } },
      { id: 'house', p: .8, im: { house: ['새집', 2, { c: { roof: ['새집 지붕', 1] }, v: { nohole: ['새집 구멍'] } }] } },
      { id: 'sq', p: .7, im: { squirrel: ['다람쥐', 2, { f: 1, sz: .7 }] } },
      { id: 'duck', p: .75, im: { duck: ['오리', 2, { f: 1, sz: .72 }] } },
      { id: 'hen', p: .85, im: { hen: ['암탉', 2, { f: 1, sz: .74 }], rooster: ['수탉', 2, { sz: .74 }] } },
      { id: 'ch1', p: .7, im: { chick1: ['오른쪽 병아리', 1, { f: 1 }] } },
      { id: 'ch2', p: .75, im: { chick2: ['왼쪽 병아리', 1, { f: 1, sz: .68 }], hedgehog: ['고슴도치', 1, { f: 1, sz: .7 }] } },
      { id: 'pet', p: .85, im: { dog: ['강아지', 3, { f: 1, sz: .8, c: { scarf: ['강아지 목수건', 1] } }], cat: ['고양이', 3, { sz: .8 }] } },
      { id: 'fly', p: .7, im: { fly: ['나비', 1, { sz: 1.5, mv: 26, c: { wing: ['나비 날개', 1] } }] } },
      { id: 'left', p: .85, im: { shoeY: ['왼쪽 운동화', 2, { f: 1, sz: .75, c: { body: ['왼쪽 운동화', 2] } }], racket: ['배드민턴 채', 2, { f: 1 }] } },
      { id: 'right', p: .85, im: { shoeR: ['오른쪽 운동화', 2, { f: 1, sz: .75, c: { body: ['오른쪽 운동화', 2] } }], car: ['장난감 자동차', 2, { f: 1, sz: .7, c: { body: ['장난감 자동차', 2] } }] } },
      { id: 'bag', p: .85, im: { bag: ['가방', 3, { c: { body: ['가방', 3] }, v: { nostar: ['가방의 별', 'body'] } }], umb: ['우산', 2, { f: 1, c: { body: ['우산', 2] } }] } },
      { id: 'ball', p: .8, im: { ball: ['공', 2, { sz: .72, c: { mid: ['공 무늬', 2] } }] } },
      { id: 'daisy2', p: .75, im: { daisy2: ['키 큰 들국화', 1, {}] } }, { id: 'daisy1', p: .75, im: { daisy1: ['키 작은 들국화', 1, {}] } },
      { id: 'tulR', p: .8, im: { tulR: ['왼쪽 튤립', 2, { sz: .72, c: { head: ['왼쪽 튤립', 1] } }] } }, { id: 'tulY', p: .75, im: { tulY: ['오른쪽 튤립', 2, { c: { head: ['오른쪽 튤립', 1] } }] } },
      { id: 'dande', p: .8, im: { dande: ['민들레', 1, { sz: .68 }] } }
    ] }, ART);
}
if (typeof module !== 'undefined') module.exports = SDSPRING;
