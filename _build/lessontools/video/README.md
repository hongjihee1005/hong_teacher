# 교실 도구 사용법 영상 (2026-12-23)

화면 캡처·부분 확대·화면 띄워 두기·포스트잇 보드 쪽을 Playwright로 실제로 눌러 가며 녹화합니다(CDP 화면 녹화).
녹화 환경에는 화면 공유·맨 위 창이 없어서 `stub.js`가 가짜 바탕화면(수업 슬라이드·학습지 그림), 가짜 화면 공유(getDisplayMedia),
가짜 맨 위 창(documentPictureInPicture → 쪽 안 iframe 창), Win+Shift+S 흉내, 커서·자막을 넣습니다. 도구 코드는 그대로 돕니다.

    cd 저장소 && python3 -m http.server 8765 &       # localhost(보안 컨텍스트)
    node _build/lessontools/video/rec.js capture /어딘가/out    # capture · zoom · pin · postit
    python3 _build/lessontools/video/mux.py /어딘가/out capture lesson-tools/media/capture.mp4
    ffmpeg -ss 2.2 -i lesson-tools/media/capture.mp4 -frames:v 1 -q:v 4 lesson-tools/media/capture.jpg   # 포스터(제목 장면)

- 효과음은 사이트 피아노(`common/lib/piano`, CC BY 3.0)와 ffmpeg로 만든 딸깍·찰칵 소리, 말소리 없음. 오른쪽 위 로고 62px(`work/class-assign/logo.png`).
- 도구 화면을 바꾸면 다시 녹화하고, 길이가 바뀌면 `build.py`의 `VIDS`(초)도 고칠 것.
