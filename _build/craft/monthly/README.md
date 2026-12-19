# 월별 계절·행사 도안 (2026-12-19)

선생님 요청: '월별로 행사 도안 이미지 예시' → '1장짜리 살려두고, 여러 장짜리도, 다른 디자인도' → '모두 키우기'(1~6학년) → '4~6학년 본 도안도 다르게' → '겹침 고치고 올리기'.

- 그림체 A(귀여운 캐릭터, 굵고 둥근 선 #3B302C, 웃는 얼굴, 파스텔). 달마다 1장짜리 1개 + 여러 장 세트 1개(12월은 오너먼트 1장 + 산타 편지 세트).
- 학년 단계(`lib.js`의 `g.stk/g.pc/g.easy/g.N/g.ys/g.module/g.adv`, `buildgraded_lib.js`의 더하기 조각 쪽):
  1학년 꾸미기 조각 3개·네모 선 오리기·굵은 선·쓰는 줄 적게(편지봉투는 반 접는 주머니) / 2학년 조각 6개까지·네모 선 /
  3학년 처음 예시 / 4학년 겹쳐 붙이기 + 더하기 조각 쪽 / 5학년 세우기·튀어나오는 칸 + 용수철·받침 / 6학년 밀고 당기는 띠·칼집 창문(선생님)·재료 자리.
- 원본: `lib.js`(쪽 틀·그림 도구), `months.js`(1장짜리 9개, `adv:` 학년 설정), `sets.js`(세트 10개, `PADV` 쪽별 학년 설정), `buildgraded_lib.js`(학년 쪽 만들기).
- 사이트 자료 만들기: `node _build/craft/monthly/gen_site.js /tmp/site` → `/tmp/site/mNN_mon.js`를 `_build/craft/`로 복사,
  `python3 _build/craft/monthly/make_fonts.py /tmp/site/glyphs.txt`(글자가 바뀌었을 때), 그다음 `python3 _build/craft/build.py`.
  `_build/craft/mNN_mon.js`·`mon_fonts.js`는 자동으로 만든 파일이라 직접 고치지 않음.
- 그림 확인용 PNG는 @resvg/resvg-js로 그렸음(저장소에는 없음). 종이로 오려 접어 보지는 못함.
