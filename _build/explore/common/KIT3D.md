# 탐구 실험관을 '실험 무대' 디자인 + 입체(three.js)로 바꾸는 법

견본: `force/src/scene3d.js`(이 틀을 쓴 첫 실험관), `g6acid`(먼저 만든 것, 자기 틀을 따로 가짐).
**실험의 차례·기록·판정·값·글은 바꾸지 않고 그림만 입체로.** 원래 SVG(draw.js)는 투명하게 남아 화면 읽기 이름이 되고, three.js·WebGL이 없거나 '평면 그림'을 고르면 그대로 보임.

## 차례
1. `cd _build/explore && python3 common/adopt.py <폴더>` — build.py·app_body.js에 고리를 넣음. '빠진 곳'이 나오면 force의 diff를 보고 손으로 넣음(`S3.sync()`=renderScene 끝, `S3.intro(no,k)`=introPic 맨 앞, `S3.home(no,글)`=homeArt 맨 앞, `S3.sheet(no,cap)`=결과 한 장 그림, railHTML의 `.lb-mg`). '살펴볼 글'은 새 배치(장면 위·할 일 아래)와 어긋나는 '왼쪽/오른쪽' 안내만 고침.
2. `<폴더>/src/scene3d.js`에 `const LAB3=(function(){… return{concl:1,live,home,intro,sheet,make}})();`를 씀.
3. 빌드 `bash common/test/bl.sh <폴더> gradeN/science/explore/<이름>.html`
4. 저장소 루트에서 `python3 -m http.server 8123`(한 번만)을 켜 두고 `bash common/test/ks.sh <html> <절대경로 폴더> e1 e2 … home` → 모은 그림을 눈으로 보고 고침. 한 단계만: `node common/test/shots.js <html> e1 <폴더> 1366 768 '' 단계id,단계id`. 모드 `lit,dark,flat,nolib`.

## LAB3
- `live()` → 지금 화면의 모습(spec) 또는 null(그 단계는 원래 그림). app의 `V()`(실험)·`R()`(기록)·`curStep()`·`UI`·`DB`를 읽음. spec은 **순수 JSON**(함수·물체 금지).
  - `k` 장면 이름 · `fx` 움직이는 행동 이름(`UI.fx?UI.fx.id:''`, 있으면 pose의 p가 0→1) · `f` 이 모습만의 카메라 {x,y,z,w,h,pit} · `yaw` · `ar`(작은 그림 가로세로비) · `head`(왼쪽 아래 상태 글) · `keep`(행동해도 가까이 보기 유지) · 그 밖의 값은 자유(높이·개수·색…). 틀이 쓰는 이름 `n·t0·t1·dur·new·still·nt·ar·p`는 쓰지 말 것.
  - 준비물 단계: `{k:'tools'+no,on:끝났나||지금 꺼내나,fx}`. 안전 용품 단계: MK에 `gear:()=>K.gearScene(['실험복','보안경','실험용 장갑'])` 넣고 `{k:'gear',on,fx}`.
- `home(no)` 실험 고르기 카드(가로로 매우 넓음 3.4:1) · `intro(no,k)` 오늘의 실험 그림 1~4(1.55:1) · `sheet(no,cap)` 결과 한 장 관찰 그림(2.4:1, cap=그림 설명 글로 어느 그림인지 가림). 모두 spec을 돌려줌. 오늘의 실험 칸은 실제로 1.25:1쯤이라 intro spec에 `ar:1.25`를 주면 잘리지 않음, 넓은 카드는 위아래가 잘리니 가운데에 모을 것. 고정 모습이라 **예상 전에 결과가 보이는 값은 넣지 말 것**(intro·home).
- `make(K)` → `{MK,ITEM}`. `MK[k]()`는 처음 쓸 때 한 번 불려 `{g,items,fit(s),pose(s,p,t),noItems(s),name(s,i),live(s)}`를 돌려줌.
  - `pose`는 **s와 p만으로 모습을 완전히 정함**(전 상태를 기억하지 않음 — 같은 장면을 작은 그림 찍기에도 씀). `live(s)`가 참이면 8초쯤 계속 움직임(기포·김).
  - `items`: 누르면 가까이 보는 물체 `{x,y,z,w,h,pit,n:'이름',bx:[가로,높이,깊이,가운데 y]}`. `sel`(CSS 선택자 또는 s→선택자)을 주면 누를 때 뒤 SVG의 그 요소를 대신 눌러 줌 — **SVG 안을 눌러야 하는 활동(칸 고르기·세기·붙이기)은 꼭 sel로.** 끌기가 필요한 활동이면 그 단계는 단추·키보드 길이 있는지 확인하고, 없으면 live()가 null.
  - `ITEM[준비물 키](g)`: data.js `tools`의 [키, 이름] 가운데 키. 가로·깊이 2, 높이 1.6 안쪽, 원점은 바닥 가운데. 하나라도 없으면 오류.
- K 도구: T(THREE) G() M(부모,geo,mat,x,y,z,그림자없음) std/phy(색,옵션) tint(색,불투명) box cyl lat([[r,y]…]) tor sph rbox(w,h,d,r) ext(shape,h,bevel) rshape tube(점들,r) cane(부모,a,b,r,재질) contact(부모,x,z,w,d,진하기: 바닥 그림자) tag(부모,글,x,z,폭,rx) setTag canvas tex decal(부모,w,h,draw,x,y,z) lcd(부모,w,h,x,y,z,{rx}).set(글,단위) beaker({r,h,liq,marks}).level(0~1) dish escale stopwatch.face(초) thermo.set(0~1) arrow(부모,a,b,색,굵기) magnifier wood(색) at(o,x,y,z,배율) mixc cl ease sm(p,a,b) rnd FF, 재질 steel dark paperM glass glassIn rim edge red. 자세한 꼴은 kit3d.js.

## 카메라·모양 규칙(force에서 배운 것)
- `fit`의 h는 '바라보는 점 위아래 반 높이'(w도 반 너비). 물체가 제목(위)·받침(아래)·화면 가장자리에 닿거나 잘리면 안 됨: 처음·중간·끝 모두. 행동할 때 위에서 내려오는 물체도 시작 자리가 제목과 겹치지 않게.
- `pit` .17 옆에서, .5 이상이면 상판이 화면을 채움(위에서). 접시·종이·지도는 .6~.85, 비커·병은 .17~.3.
- 키 큰 물체와 자세히 볼 곳이 함께 있으면 자세히 볼 때 `f`로 그곳에 다가감. 화면·눈금 글은 바로 읽히는 방향으로(누웠으면 큰 화면을 따로).
- 물체 둘이 앞뒤로 겹쳐 하나가 안 보이면 안 됨. 견주는 것은 옆으로 나란히.
- 색 있는 액체는 밝은·어두운 실험대 모두에서 제 색으로 보이게(투과를 낮춤). 흰 물체는 배경과 구별되게 그림자.
- **사람·손·얼굴 모형, 옷걸이에 건 실험복은 넣지 않음**(선생님 요청). 손으로 하는 일은 화살표·물체의 움직임으로.
- 물체의 모양·비율은 실제처럼. 이모지 금지. 이름표 글은 data.js·draw.js에 있던 낱말만(빌드가 범위 밖 낱말을 막음 — kit3d.js 주석·scene3d.js 주석도 검사되니 금지어가 든 말을 피함). 결론 낱말이 미리 보이는 이름표 금지.
- 폴리곤은 아낄 것(교실 노트북). 같은 물체 여러 개는 재질·geometry를 함께 쓰거나 InstancedMesh.
- `common/`은 여러 실험관이 같이 쓰므로 한 실험관 때문에 고치지 말 것. 틀의 잘못이면 적어 두고 한 번에.

## 다 됐는지
`ks.sh` 알림(ERR·LOG·가로넘침·겹침·잘림·'작은 그림이 다 안 바뀜'·인쇄 쪽 수) 0개, 1366×768 모든 단계 그림을 눈으로 봄, `lit` 한 실험·`390 844` 한 실험·`1024 768` 한 실험·`flat`·`nolib` 한 단계씩.
