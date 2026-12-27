# 창체 그림 틀 — 장면 글 문법과 목록
`배경; 항목; 항목; …`   항목 = `이름:변형@x,y*크기` (변형·y·크기 생략 가능). 화면 480×270, 바닥 y≈238, 아이 키 약 135·어른 약 165(기본 크기). 뒤에 쓴 것이 앞에 보임.
사람 = `이름:자세/표정+꾸밈+꾸밈+=소품_변형@x`   예) `girl:hold/smile+helmet+=book@200`, `boy:call/worry+=phone_119@150`
- x: 14~466. 사람 둘은 90px, 사람과 큰 소품은 100px 넘게 띄움. **y는 되도록 쓰지 않음**(기본 y가 알맞은 높이). 표시(ok·say·text…)만 y로 자리를 정함(위쪽 y 30~70, 사람 머리는 y≈110).
- 말풍선 `say:글@x,y` 꼬리는 왼쪽 아래 → 말하는 사람 오른쪽 위에 둠(글 12자 안팎). 글에는 ; @ : 를 쓰지 않음. `/`는 줄 나눔(sign·board·rules·chat·phonebig).

## 배경
plain[:warm|mint|blue|pink|purple|yellow|gray] split(왼쪽 분홍=나쁜 예, 오른쪽 초록=좋은 예, 가운데 x240) bathroom classroom hallway stairs playground field(운동장) gym lab(과학실) home(거실) kitchen(조리대 윗면 y146) bedroom street(도로 y177~241) crossing(횡단보도 x188~294) alley(골목) busstop busin(버스 안) carin(차 안) subway(승강장) sea pool river mountain forest snow rain storm heat(폭염) dust(황사·미세먼지) flood night firebld(불난 건물) smokeroom(비상구 문 x395) quake rubble(무너진 건물) factory site(공사장) office hospital shop park camp(밤 텐트) shipdeck(배) planein(비행기 안) hall(무대) crowd(사람 많은 곳) screen(큰 화면) table(책상 위) space body

## 사람
boy girl boy2 girl2 boy3 girl3 baby teacher teacherm mom dad grandma grandpa adult woman stranger doctor nurse cop(경찰) firefighter(소방관) medic(구급대원) worker(안전모 일꾼) driver cook scientist lifeguard
자세: stand wave point(오른쪽 가리킴) pointup up cheer no(팔짱 X, 거절) stop(손바닥) run walk sit fall(미끄러짐) trip(앞으로 넘어짐) duck(머리 감싸고 웅크림) low(코 막고 낮은 자세) kneel cover(맨손으로 입·코 가림) elbow(옷소매 안쪽으로 입 가림 — 바른 기침 예절) think ear(두 손으로 귀 막기 — 시끄러울 때) listen(한 손을 귀에 대고 귀 기울여 듣기) call(귀에 전화) hold(두 손으로 들기) give cold(떨기) selfhug(두 팔을 엇갈려 어깨를 감싸기, 떨지 않음) hurt(다친 무릎) belly(배 아픔) head(머리 아픔) throat(목 잡음) ear hug push throw bow stretch reach lie(누움)
표정: smile happy oops worry sad cry angry hurt calm sleep dizzy talk wow mean sick
꾸밈: helmet(자전거 안전모) pads vest(형광 조끼) lifevest hardhat goggles glasses mask gloves labcoat apron rain hood winterhat coat scarf sunhat swim barefoot boots bag belt(안전띠) earmuff headphone sweat bandage(머리) sling(팔걸이) cast(다리 깁스) knee(무릎 상처) burn(손 데임) handcut
`+=소품[_변형]` 으로 손에 듦(작은 소품만).

## 표시
ok no ban(큰 금지) warn num:1 q ex text:글 title:큰 글 label:이름표 say:글 thinkb:글 arrow:right|left|up|down zzz star heart[:break] spark bang sweat pain music noise timer[:30초] clock[:9:30→`clock:9`처럼 콜론 없이] calendar[:3월] rules:첫째/둘째/셋째(체크 목록 판, 가운데 y110) call:119|112|117|1366|1388(전화번호 판) promise(새끼손가락 약속)

## 표지·종이
sign:글/글 wetsign wsign[:fire|electric|slip|fall|poison|hot|head](노란 경고) bansign[:fire|smoke|touch|enter|water|phone|drink|run] mustsign[:helmet|mask|glove|boots|goggles|ear](파란 지시) exit kc poster[:글] paper[:제목] check(점검표) book[:글] letter board:글/글(칠판) banner:글 card[:글] speaker megaphone

## 집·생활
door[:open] sink tap[:hot] soap bubbles wash(손 씻는 손) towel puddle toilet stair escalator elevator outlet[:spark] multitap[:fire] plug wire(벗겨진 전선) hairdryer iron microwave[:fire] stove[:on|pot|fire] pot[:hot] pan knife scissors cutter pencil table desk chair bed[:kid|sick] sofa tv[:news] window[:open|tape] fridge fan aircon lampd bag hat umbrella raincoat wintercoat tshirt shoes gloves
apple veggie snack candy icecream bread egg rice[:hot] meal meat peanut milk water can[:energy|beer] coffee choco ramen spoiled(상한 음식) labelfood(식품 표시)

## 놀이·운동·야외
slide swing[:kid] seesaw climb(정글짐) trampoline ride(놀이기구) ball[:basket] jumprope mat vault(뜀틀) sled skate[:ice] inline kickboard[:rider|two|kid] helmet pads vestr lifevest tube lifering wavebig jelly swimmer[:help|vest] tent campfire burner[:big] trail cliff map
dog[:leash|muzzle|angry] cat snake bee tick tree bush rock rockfall sun cloud[:dark] raincloud snowflake snowman ice lightning wind typhoon dustc dustmeter:좋음|보통|나쁨|매우 나쁨

## 교통
light[:red|green|blink] car[:red|blue|yellow|white|green|taxi|police] bus[:school] truck motorcycle[:rider|nohelmet|box] bike[:kid|helmet|night|two|hands|phone|fixie] bikelight train subwaydoor[:open] gap ship plane seat[:kid|nobelt|baby|empty] carseat buckle cone schoolzone speed30 stopline bikeway blindspot(트럭 사각지대) mirror ambulance firetruck

## 사람 사이·디지털
phone[:call|119|112|117|game|video|warn] phonebig:글/글(대화 화면) chat:글/글 computer[:bad|chat|game] tablet[:video] gamepad sticker coin money creditcard lock[:open] shield house[:safe(지킴이집)] police(경찰서) school hospitalb fence barrier hands(악수) scale gavel cctv trash wall family medal chart[:down]

## 약·몸
medicine[:글] pills syrup pharmacy cig cigpack vape smoke[:white] lung[:bad] brain[:bad] heartorgan liver[:bad] stomach[:bad] beer soju band fever[:cold] virus mask vaccine cough

## 재난
fire ext[:spray](소화기) hydrant(소화전) alarm bell detector sprinkler blanketf(소화 담요) wettowel quakel crack fallitem under[:boy](책상 밑에 들어간 아이) radio flashlight kit(비상 가방) gasvalve[:closed] gasleak explosion meteor satellite building[:crack] shelter sandbag floodcar

## 일터
hardhat boots goggles earmuffs ladder[:bad] ladderman crane boxes[:mess] box machine[:stop] broom tools[:mess] hammer dustwork

## 응급
aed[:box] pads2(패드) cpr[:aed|alone](가슴압박 하는 모습) heimlich(배 밀어 올리기) backblow(등 두드리기) bandage gauze press(상처 눌러 지혈) splint(부목) sling3(삼각건) icepack coolhand(찬물에 식히기) burnhand firstaid(구급상자) ointment tweezers blanket stretcher swell(부은 발목) legup(다리 올리고 냉찜질) metronome beatline

## 과학실·기타
beaker[:red|green] flask lamp[:off](알코올램프) hotplate chem[:fire|poison] magnifier flower gift doll robot smallparts magnet battery fireworks

## 더 넣은 소품 (2026-12-24)
drone(드론) butane(부탄가스 통) breaker(누전 차단기) intercom(인터폰 화면) doorbell(초인종) yellowcarpet(옐로카펫) footmark(노란 발자국) earphone(이어폰) inhaler(천식 흡입기) milktooth(우유 컵에 담근 이) aedsign(초록 AED 표지) locsign:03-07(산 위치 표지판) swimcap(수영모) pole(전봇대). `+gloves`는 이제 남색 장갑으로 또렷이 보임.
harness(안전대) hole(바닥에 뚫린 구멍) hole:cover(구멍 덮개).
descender(완강기: 지지대에 건 통과 줄·벨트) heater(난로) lighter(라이터) comet(혜성) shutter(방화 셔터) exitlight(통로 유도등).
bus:express(고속버스).
bone bone:break(부러진 뼈) kettle(주전자) cooker(전기밥솥) manikin(심폐소생술 연습 인형) tobacco(담배 식물) medbin(폐의약품 수거함) pillbag(약봉투) carkey(차 열쇠) phonebasket(휴대폰 바구니).
light:off(꺼진 신호등). kickboard:rider는 안전모를 씀.
numbhand(저린 손) milk:글(우유갑 글자).

## 새 묶음에 더한 그림 (2026-12-24, props2.js)
배경: ocean(모래밭 없는 바다 — 독도·배에 씀).
사람 꾸밈: +wheelchair(휠체어를 탐 — 자세는 wave·hold·point·stand·cheer 등) +cane(흰 지팡이) +hearing(보청기) +hanbok(한복).
나라·통일·독도: taegukgi[:flat] mugunghwa korea[:one(하늘색 한반도)|line(휴전선)|dokdo(독도 이름표)](키가 커서 *0.8 안팎) dokdo(왼쪽 서도·오른쪽 동도, 폭 190, y196 기본) gull(괭이갈매기) sealion(바다사자·강치) lighthouse oldmap[:이름] oldbook[:책 이름 4자] oldboat ktrain[:행선지] dmzfence(철책) crane2(두루미) deer(사슴·고라니 자리) kite yut
문화·음식: globe noodle ricecake kimchi passport
장애 이해·권리: wheelchair whitecane guidedog hearingaid braille(점자판 — 무슨 글자인지 말하지 않음) tactile[:line](점자블록 점형·선형) ramp pkwheel(장애인전용주차 표지) signhand(수어하는 손) caption[:자막](자막 있는 화면) balance[:tilt](저울) ballot rightcard:글
건강·생명·마음: mosquito seed[:sprout|tree] nest hatchegg mindjar(마음 병) mindbox[:글](마음함·우체통) mindtree[:글/글/글](다섯 개까지, 두 글자) candle moodface:happy|sad|angry|worry|calm looking(거울) microscope petridish
작은 소품(moodface·seed·petridish·rightcard 등)은 *1.3~1.6으로 키워도 됨.
spill(바닥의 구토물·쏟은 것).
ger(몽골 집) jegi(제기) dumpling(만두·보즈) taco thumb(엄지 척). 사람 꾸밈 +sk1(밝은) +sk2(황갈색) +sk3(갈색) +sk4(진한 갈색) = 살빛 — 누구에게나 쓸 수 있고, 한 아이는 장면마다 같은 살빛으로.
woodlion(나무 사자 — 이사부 이야기).

## 새 그림 (2026-12-26 선생님 승인 — 영어 소리 마을 그림 느낌, 사람은 동물이 아니라 새 캐릭터)
창체 자료실·교과 책 만들기·3~6학년 사회가 **같은 원본**을 씀. 읽는 차례: core → bg → props → props2 → (교과 책·사회 소품) → **맨 끝에 look.js**.
- `core.js` 사람(팔 `arms()`·머리 `skull()`·표정 `face()`·자세 `PO`), 장면 글 읽기. 교과 책의 옛 `cute.js`를 여기로 합침. 캐릭터 규칙은 `_build/subjbook/newchar/README.md`.
- `bg.js` 배경 53가지. `put(이름들, x0, x1, 그림)` = 장면에 같은 물건이 있거나 그 자리에 다른 것이 있으면 저절로 빠지는 물건. `CCART.calm=1`이면 모두 뺌('그림에서 찾기'). `data-n` = 선·명암을 넣지 않는 면.
- `look.js` 그리는 마지막 손질: 차분한 색(`soft`)·면마다 명암·바깥선 1.9로 맞춤(`even`). **색에 뜻이 있는 표지·신호등·지도는 `KEEP`(그대로), 연기·물·빛은 `AIR`(바깥선 없음).** 새 표지 소품을 만들면 `KEEP`에 넣을 것.
  소품에 이미 짙은 바깥선(`OWN`)이 있으면 선 색만 맞추고 덧두르지 않음. `CCART.flat=1` = 색칠용(명암 없음, 사람은 흰 면·까만 선), `CCART.tint(s)`·`ink(s)` = 사람 하나만 쓸 때(인형).
- 집 안·침실(와 목욕하는 장면)에서는 저절로 맨발(`HOMEY`). 신발·불·지진·연기가 있는 장면과 일하는 어른은 빼놓음.
- 소매가 긴 옷의 팔은 `sleeve()`가 어깨부터 손목까지 한 벌로 그림 — 조각으로 나누면 끊겨 보임. 손잡이를 잡는 자세는 `grip`(자전거·킥보드·오토바이).
- 고친 뒤 볼 것: 물건이 떠 있지 않은지 · 손목 소매 끝선과 발목 · 선 굵기 · 횡단보도 줄은 차가 가는 쪽과 나란히, 오른쪽 통행 · 든 손을 가리지 않는지 · 더한 물건이 다른 것으로 보이지 않는지. 작은 그림 말고 확대해서 볼 것.
- 소품 이름은 세 자료가 함께 쓰므로 겹치면 다른 쪽 그림이 바뀜(3학년 사회의 언 강 `rice`가 창체 밥그릇 `rice`를 덮고 있어 `ricecut`으로 고침).
- `street`·`busstop`에서 y를 안 적은 사람은 가까운 인도(y 257)에 섬(run·trip·fall·lie·cheer는 예전 자리). `street`에 건물이 있고 탈것이 없으면 차도 대신 넓은 인도(`C.plaza`, 건물 이름 `HB`·탈것 이름 `CARS`).
- `classroom`에 `window`를 놓으면 칠판이 그만큼 좁아짐.
