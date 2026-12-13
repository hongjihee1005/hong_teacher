# 유튜브 자동 올리기 (초등교사 홍지희)

컴퓨터의 한 폴더에 동영상을 넣어 두면 유튜브 채널에 저절로 올려 주는 프로그램입니다.
**선생님 컴퓨터(윈도우)에서 실행합니다.** 사이트(GitHub Pages)와는 상관없는 도구입니다.

## 하는 일
- 지켜보는 폴더에 새 영상(.mp4·.mov 등)이 생기면 올립니다. 복사가 덜 끝난 파일은 기다렸다가 올립니다.
- **제목** = 파일 이름. 같은 이름의 `.txt`가 있으면 첫 줄이 제목, 나머지가 설명.
- **미리보기 이미지** = 같은 이름의 `.jpg`/`.png`(채널 전화번호 인증이 되어 있어야 함).
- **재생목록** = 하위 폴더 이름. 예) `유튜브올리기/3학년 수학/3학년 12화 · 분수.mp4` → 재생목록 '3학년 수학'(채널에 같은 이름의 재생목록이 있어야 함, `create_missing_playlist: true`면 새로 만듦).
- 다 올린 영상은 `done_folder`로 옮기고 `uploaded.json`에 적어 두어 **두 번 올리지 않습니다.** 기록은 `upload_log.txt`.

## 처음 한 번만 할 일

### 0. 파이썬 설치
https://www.python.org/downloads/ 에서 설치(설치 화면 아래 **'Add python.exe to PATH'에 체크**).

### 1. 구글 클라우드에서 열쇠 파일(client_secret.json) 받기
1. https://console.cloud.google.com/ → 새 프로젝트(이름 예: 유튜브 자동 올리기). 우리 반 교실 드라이브 저장에 쓰던 프로젝트를 그대로 써도 됩니다.
2. 'API 및 서비스' → '라이브러리' → **YouTube Data API v3** → 사용.
3. 'OAuth 동의 화면'(Google 인증 플랫폼): 외부, 앱 이름·이메일 입력 → '대상'에서 **테스트 사용자**에 유튜브 채널 구글 계정을 넣기.
4. '사용자 인증 정보' → 사용자 인증 정보 만들기 → OAuth 클라이언트 ID → 애플리케이션 유형 **데스크톱 앱** → 만들기 → **JSON 다운로드**.
5. 받은 파일 이름을 `client_secret.json`으로 바꿔 이 폴더에 넣기. **이 파일은 남에게 주거나 인터넷에 올리지 마세요.**

### 2. 설치·설정
1. `1_install.bat`(설치하기) 두 번 클릭 → 필요한 프로그램 설치, `config.json`이 생김.
2. `config.json`을 메모장으로 열어 고치기(아래 표).
3. `3_run.bat`(유튜브 자동 올리기) 처음 실행 → 브라우저가 열리면 채널 계정으로 로그인 → '확인되지 않은 앱' 화면이 나오면 '고급' → '(앱 이름)(으)로 이동' → 허용. 그다음부터는 묻지 않습니다(`token.json`에 저장).

| 설정 | 뜻 |
|---|---|
| `watch_folder` | 지켜볼 폴더(윈도우 주소도 `/`로 쓰거나 `\\`로 두 번) |
| `done_folder` | 올린 영상을 옮길 폴더. `""`이면 옮기지 않음 |
| `privacy` | `private`(나만 보기, 기본) · `unlisted`(일부 공개) · `public`(공개) |
| `made_for_kids` | 아동용 영상이면 `true`. **유튜브·법(COPPA)에 따른 선언이니 선생님이 직접 정하세요** |
| `category_id` | `27` = 교육 |
| `default_description`·`tags` | 설명 글(.txt가 없을 때)·태그 |
| `check_every_minutes` | 몇 분마다 폴더를 볼지 |

## 쓰는 법
- `3_run.bat`(유튜브 자동 올리기): 창을 켜 두는 동안 폴더를 계속 지켜봄.
- `2_preview.bat`(올릴 목록 미리 보기): 실제로 올리지 않고 무엇이 어떤 제목으로 올라갈지만 보여 줌(처음에 꼭 해 보기).
- 컴퓨터를 켤 때마다 저절로: `Win+R` → `shell:startup` → 열린 폴더에 `3_run.bat`(유튜브 자동 올리기)의 바로 가기를 넣기.
  또는 작업 스케줄러에 `py 경로\yt_upload.py --once`를 하루 한 번 등록.

## 꼭 알아 둘 것
- **하루 올릴 수 있는 수**: API 할당량은 기본 하루 10,000점이고, 구글 문서의 할당량 계산표에는 영상 하나 올리기(`videos.insert`)가 1,600점으로 적혀 있어 **하루 6개쯤**입니다(2026-12-11 확인, 바뀔 수 있으니 구글 클라우드 콘솔 '할당량' 화면에서 확인. 더 필요하면 구글에 늘려 달라고 신청). 다 쓰면 프로그램이 알려 주고 기다렸다가 이어서 올립니다(미국 태평양 시간 자정, 한국 오후 4~5시에 다시 채워짐). 채널 자체의 하루 업로드 한도도 따로 있습니다.
- **검수 전 프로젝트는 비공개로 잠길 수 있습니다**: 확인되지 않은 API 프로젝트로 올린 영상은 유튜브가 '비공개(잠김)'으로 바꿀 수 있고, 잠긴 영상은 스튜디오에서 공개로 바꿀 수 없으며 이의 신청도 안 됩니다(유튜브 고객센터 '비공개로 잠긴 동영상'). 그때는 유튜브 사이트에서 다시 올리거나 구글 API 감사를 받아야 합니다. 2026년에 이 제한이 풀렸다는 글도 있으나 공식 문서로 확인하지 못했습니다. 기본값은 `private`(선생님이 고른 비공개 — 잠김과 다름).
- 동의 화면이 '테스트' 상태면 로그인(token)이 7일마다 풀릴 수 있습니다. 그러면 브라우저 로그인이 다시 뜹니다.
- 원본: 이 폴더의 `yt_upload.py`. 비밀 파일(`client_secret.json`·`token.json`)과 기록은 `.gitignore`로 저장소에 올리지 않습니다.

## 출처
- 비공개로 잠긴 동영상: https://support.google.com/youtube/answer/7300965
- YouTube Data API `videos.insert`: https://developers.google.com/youtube/v3/docs/videos/insert
- 할당량 계산: https://developers.google.com/youtube/v3/determine_quota_cost
- 업로드 예제(재시도 방식): https://developers.google.com/youtube/v3/guides/uploading_a_video
- 데스크톱 앱 OAuth: https://developers.google.com/youtube/v3/guides/auth/installed-apps
