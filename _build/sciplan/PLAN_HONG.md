# 과학 홍지희 선생님 버전 5~6학년 — 진행 계획 (2026-12-06 선생님 요청)

선생님 말씀: "5학년 1학기 버전 해 줘. 그 다음은 5-2학기, 다음은 6학년 1학기, 6학년 2학기 이어서 해 줘. 계속 해 줘."
이어서 "그 다음은 탐구 실험실도" — 네 학기를 다 마친 뒤 탐구 실험실(실험관) 쪽 일을 이어서 함(무엇을 할지는 그때 선생님께 여쭙기: 지금 3~6학년 탐구 실험관은 모두 열려 있음).
**새 세션은 이 파일의 '다음 할 일'부터 바로 이어서 하세요**(선생님이 다른 일을 시키지 않았으면).

**다음 할 일:** 6학년 2학기 홍지희 버전(1·2·4단원 작성 중 → 검토 → 열기, `SEM=2`, `lessons2_uN.py`, 키 `sci62-uN-lM` — 과학방 카드·run_all.py(`build.py sem2`·`index_build.py sem2`)·prep6.py HONG에 2 더하기·CLAUDE.md는 5학년 2학기처럼, 3단원은 '준비 중'). 작성 안내 BRIEF·검토 안내 REVIEW는 스크래치 g5h/에 있었음 — 없어졌으면 이 파일과 grade4/science/_build/BRIEF_WRITER.md로 다시 씀.

## 차례와 현황
| 차례 | 학기 | 상태 |
|---|---|---|
| 1 | 5학년 1학기 | ✅ 27개 열림(2026-12-06, main) |
| 2 | 5학년 2학기 | ✅ 25개 열림(2026-12-06, main) |
| 3 | 6학년 1학기 | ✅ 28개 열림(2026-12-06, main) |
| 4 | 6학년 2학기 | 만드는 중 (3단원은 지도서 PDF 62MB라 읽지 못함 → 1·2·4단원만) |
| 5 | 탐구 실험실 | 선생님께 무엇을 할지 여쭙기 |

## 빌드 (4학년 `grade4/science/_build/`와 같은 틀)
- 폴더 `grade5/science/_build/`·`grade6/science/_build/` — 4학년 것을 복사, 학년은 경로에서 읽음(`build.py`·`index_build.py`의 `G`), 단원 이름 `units.py`.
- 원본 1학기 `lessons_uN.py`·`examples_uN.py`, 2학기 `lessons2_uN.py`·`examples2_uN.py`. 키 `sci<학년><학기>-uN-lM`.
- `cd gradeN/science/_build && [SEM=2] WM_CACHE=$PWD/../../../_build/wmcache python3 -B build.py [키 …]` → `../sem1-hong/`·`../sem2-hong/`, 목록 `[SEM=2] python3 index_build.py`, 예시 점검 `[SEM=2] python3 ex_check.py N`, 화면 점검 `python3 check.py ../semS-hong/uN-lM.html`.
- 지도서 Drive ID는 `_build/sciplan/PLAN.md`. 지도서 글은 저장소에 넣지 않음.
- 학기를 열 때: 과학방 카드(`gradeN/science/index.html`, '1학기 · 홍지희 선생님 버전'), `_build/auto/run_all.py` BUILDS, CLAUDE.md 한 절, 실험 준비 길잡이(`_build/labguide/`)에 홍지희 버전 링크를 넣을지 확인.
- **check.py는 빈 자료로만 잼** — 자료판 '반 전체'·비교·결론(교과서 문장 펼침)은 데모 자료를 localStorage에 넣고 1366×680에서 다시 잴 것(4-2에서 40~250px 넘침을 찾았음).
