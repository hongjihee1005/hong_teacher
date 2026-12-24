# 만들기 공방 공용 틀

화면·단계·기록·인쇄·입체 작업대는 여기 `src/`에 있고, 만들기마다 **내용만** 씁니다. 본보기: `../g4water`(물·유리, 고르기 셋), `../g4planet`(고르기 여덟, 인쇄 더하기, 자기 기능).
`common/src`는 모든 만들기가 함께 쓰므로 혼자 고치지 말 것(고치면 모두 다시 빌드·점검).

## 1. 파일

```
_build/make/g<학년><이름>/build.py
                         /src/data.js   글·고르기·단계·준비물·카드 (ITEMS, WORK)
                         /src/scene.js  입체 장면 (SCENE)
                         /src/flat.js   평면 그림 (FL) — 평면 보기, WebGL 없음, 만드는 방법 인쇄
                         /src/own.css, own.js   꼭 필요할 때만
```

```python
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade4/science/make/water.html', water=True, own=[], ban=['범위 밖 낱말'])
```

`water=True`면 `WET`(물·유리·랩), `own=['own.js']`는 data.js와 flat.js 사이에 넣음. 이모지와 `ban` 낱말이 있으면 빌드가 멈춤.
**data.js 맨 바깥에서는 `document`·`P()`·`line()` 등을 부르지 말 것**(빌드가 node로 `WORK.page`를 읽음). 함수 안에서는 됨.

`python3 -B build.py` → 루트에서 `python3 _build/theme/apply_content_theme.py <나온 html>`. 메뉴와 자동 보완 목록은 일을 맡긴 쪽이 정리함.

## 2. data.js — `const WORK={…}`

| 칸 | 뜻 |
|---|---|
| `key` | 기록 이름 `hj-g<학년><이름>make-v1` |
| `items` | `{A:{n:'이름', mk:'작은 머리에 쓸 이름'}}` |
| `ask` `thing` `made` | 고르라는 안내 · 사진 안내에 쓸 물건 이름 · 인쇄물 맨 아래 줄 |
| `fixName` `last` | 넷째 단계 이름(없으면 '고치기') · 만들기 끝 단추(없으면 '살펴보기') |
| `turn:['장면']` | 돌려 보는 장면 — '끌어서 돌려 봐요' 안내 |
| `pickScene(sel)` `pick(sel)` | 고르기 장면 · `{t 제목, go 단추 글, b 받침}` |
| `plan(id,p)` `fix(id,p)` | `[()=>쪽, …]` |
| `steps(id)` | `[단계, …]` |
| `kit(id)` | `[['키','이름','좁은 화면에서 쓸 짧은 이름'?], …]` 준비물 |
| `card(id,p)` | `{small,h,p,alt,f:[['칸','이름','도움말',화면 줄 수,인쇄 줄 수], …]}` 첫 칸은 만든 사람 |
| `shot(id,p)` | 카드에 찍을 장면, 없으면 `null`(사진 자리만) |
| `how(id,p)` | 만드는 방법 한 장 `{h 제목, p 준비물(html), memo:['칸 이름',쓴 글], src '이 자료' 밝힘}` |
| `page` | `{title, where:'4학년 과학', desc, prints:[['how',이름,설명],['card',…]], foot:[…], teach:[선생님 안내…], ours:[이 자료에서 정한 것…], dlg?}` |
| 골라 쓰기 | `act:{이름(v,b){}}` 단추 동작, `input(k,el)`·`change(k,el)`(true면 저장하지 않음), `init()`, `print:{k(){PR.out(html,'pr-이름')}}` |

**쪽** `{t 제목, n 제목 아래 한 줄, b 받침, ok 이어서 켜짐, s 장면, hit(v) 장면에서 누름, must 마지막 쪽도 ok여야 함}`
**단계** `{k 장면, s:{st:1}, ms 움직이는 시간, t 이름, d 큰 글 한 문장, c 조심해요, csrc:1, tip 도움말, src:1, b(), ok}`
- `src:1`·`csrc:1`은 '(이 자료)'를 붙임 — 지도서에 없는 도움말·조심해요에 꼭. 지도서 글·그림은 저장소에 넣지 말 것.
- 작품 이름을 학생이 짓게 하면 길어질 수 있으니 `g4water/src/own.css`의 인쇄 카드 규칙을 함께 넣을 것.
- 학생이 쓰는 단계: `pd` = 쓴 글(인쇄, 비었으면 줄), `np:1` = 인쇄에 그림 빼기. `hx`는 인쇄 제목 뒤에 더할 글.

**받침 부품**(함수 안에서만): `say(큰 글,작은 글)` · `one(칸,[[값,글]…])` 하나 고르기 · `many(…)` 여러 개 · `line(칸,이름,도움말,최대)` 한 줄 쓰기 · `rows([[이름,one(…)]…])` · `checks([[칸,물음]…])` 네/고칠래요 · `msg(글,맞음)` · `tell(글)` 맞고 틀림 없는 말 · `note('care'|'', 머리, 글)`(제목 아래 `n`) · `kitPage(id)` 준비물 쪽 · `btn(동작,글,클래스)`.
기록은 `P()`(지금 것)·`PO(id)`, 바꾼 뒤 `upd()`, 썼는지 `has(칸)`. 장면을 눌러 고르게 하려면 `hit:v=>A.one(v,'칸')`. 도우미 `esc jo(낱말,'이','가') rnd(i,씨앗) RM(움직임 줄이기)`.

## 3. scene.js — `const SCENE=K=>{ const {T,G,std,phy,M,box,cyl,lab,…}=K; const MK={}; …; return MK }`

`MK.이름()`은 처음 한 번만 만들고 `{g, fit(s), pose(s,p,t), hit|hitOf(s), live(s)?, spin(s)?, prep(s)?, up?}`를 돌려줌.
- `fit(s)` → `{x,y,z 볼 곳, w,h 보여야 할 반폭·반높이, pit 내려보는 각}`. `s.nar`(좁은 화면)이면 따로 정할 것. 받침·제목에 닿지 않게 h를 넉넉히.
- `pose(s,p,t)` 단계 안에서 p가 0→1(`ms` 동안). **p만으로 모습이 정해지게**(다시 보기·인쇄 카드·움직임 줄이기에서 p=1). p=0에도 물건이 화면에 보이게.
- `hit:[{o:물체, sel:'A'}]` 누르는 곳, `live` 끝난 뒤에도 움직임(12초), `spin` 끌면 돌 물체.
- 준비물은 `MK.kit=()=>kitScene(id=>KIT[id], 키=>물체)`(물체는 가로·깊이 2 안쪽).

이름표 `const l=lab(부모,'글',x,y,z,{sel:'A'})` → `l.on` 보임, `l.sel` 고른 것, `l.ok` 맞음. `sel`이 없으면 글만.
`K`: 재질 `std phy steel dark blackP paperM bandM` · 모양 `box cyl lat sph tor rshape ext rbox` · 넣기 `M(부모,모양,재질,x,y,z,그림자 없이)` · 바닥 그림자 `contact(부모,x,z,w,d,진하기)`(모든 물건에) · `cane(부모,[a],[b],굵기,재질) sheet cmat curveArrow(점들)` · 도구 `scissors() pen(색,유성펜) penSide pencil glue tapeCase tapeT block clayLump smallBox(글,색,w,h,d)` · 셈 `cl ease sm(p,a,b) lerp noise` · 그림 붙이기 `tex(canvas(w,h,그리기))`.
물·유리는 `const W=WET(K)`: `bowl(R,H) cup(r,h) vessel(옆모습,두께,재질)` · `water(그릇,색,진하기).set(높이)` · `film(R,H).set({d,mx,up,gap})` · `Beads(부모,수).put(i,x,y,z,크기,눌림)…done()` · `Dots`(수증기 점 — '보이지 않아 점으로 나타냈다'고 밝힐 것) · `stream jug marble elastic roll sunPatch`. 겹쳐 보이면 `order(물체,순서)`(안쪽 것이 작은 수).

## 4. flat.js — `const FL=(function(){…return{scene(s,o), one(id)}})()`

`scene`은 `FK.svg(그림,o)`(판 800×400)를, `one`은 카드용 `<svg>`를 돌려줌. **처음에 `FK.big(o.bare)`**, `o.bare`면 인쇄용(이름표 줄이고 그림 크게). 누르는 곳은 `<g data-a="pl" data-v="A" role="button" tabindex="0" aria-label="…">`. `s.k`마다 하나씩 모두 그릴 것(입체에 있는 장면이 빠지면 안 됨). 도우미 `FK.f at lb arrow lump pen sci box`.

## 5. 지킬 것

- 흐름은 다섯 단계 그대로. 만들기 한 단계 = 큰 글 한 문장 + 도움말 한 줄 + 조심해요 한 줄(옆에 띄워 두고 멀리서 봄).
- 화면이 결과를 정하지 않음: 시험한 것은 학생이 진짜 작품을 보고 적음. 결과를 보여 주는 그림은 '시간을 짧게 보여 주는 그림'처럼 무엇인지 밝힘.
- 알약 단추, 늘어놓은 상자, 긴 설명, 사람·손·얼굴 모형, 원색 넣지 않기. 손 움직임은 물건이 스스로 움직이거나 `curveArrow`로.
- 색은 나무 책상에 어울리게 가라앉은 색. 투명한 것은 가장자리와 반사로 보이게(뿌옇게 하지 말 것).

## 6. 점검과 완료 기준

루트에서 `python3 -m http.server 8123`(이미 켜져 있으면 그대로 씀).

```bash
node _build/make/common/test/walk.js grade4/science/make/water.html /절대/폴더 all 1366 768 print
python3 _build/make/common/test/sheet.py /절대/폴더 A_ 모음.png 4 560      # 한 장에 모아 보기
```

모드(쉼표로 이음) `dark flat nolib anim print`, `as=<다른 html>`은 앞뒤 견주기. 단추를 모두 눌러 가며 JS 오류·가로 넘침·겹침·잘림·이름표 가림·인쇄 쪽 수를 재고 '이상 없음'이나 알림을 적음. 한 번에 하나씩 나눠 돌리면 빠름(고를 것 id를 따로).

- [ ] 1366×768 · 1920×1080 · 1024×768 · 390×844, dark, flat, nolib 모두 '이상 없음'
- [ ] 만드는 방법·작품 카드 인쇄가 빈 것·가득 쓴 것 모두 A4 1쪽
- [ ] `anim` 다섯 장면을 눈으로 봄(물건이 화면 밖·제목 뒤로 가지 않음, 서로 뚫지 않음)
- [ ] 스크린숏을 직접 보며 두 번 이상 다듬음, 평면 그림과 인쇄 그림도 봄
- [ ] 지도서의 차례·준비물·안전과 한 줄씩 대조, 없는 것은 '(이 자료)'와 `page.ours`에
