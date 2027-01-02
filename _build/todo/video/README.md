# T할일모아 사용법 영상 (2027-01-02)

앱의 '예시로 둘러보기'를 Playwright로 실제로 눌러 가며 장마다 녹화하고(1920×1080) 말소리·자막·로고를 얹습니다. 영상 파일은 저장소에 넣지 않습니다(유튜브에 올림).

    cd todo-hub2 && python3 -m http.server 8790 &
    python3 voice.py <모델 폴더> <출력 폴더> [장_줄 …]   # lines.json의 둘째 글 → AI 음성(Supertonic 3, sherpa-onnx, 목소리 F1). 모델 폴더에는 m/(음성)·asr/(받아쓰기 확인)
    node rec.js <출력 폴더> intro week add edit view share set phone end   # 장 이름을 골라 그 장만 다시 찍을 수 있음, 둘로 나눠 함께 돌리면 빠름
    python3 mux.py <출력 폴더> <저장.mp4>                 # 같은 이름 .srt와 장 시작 시각도
    node thumb.js <저장.png>

- 앱 화면을 바꾸면 그 장만 다시 찍을 것. 이름과 할 일은 모두 앱의 예시 데이터.
- 구글 로그인 화면은 찍지 않음(로그인 단추까지만). 날짜는 2027-03-11로 고정.
