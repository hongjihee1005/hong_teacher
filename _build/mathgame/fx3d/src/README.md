# 풍선 터뜨리기 입체 화면 그림 원본 (2026-12-16)

- `threejs_balloon_sky.html` + `threejs_shoot.mjs`: three.js로 풍선 8색(`bal_*.webp`), 하늘·언덕(`sky.webp`), 구름(`cloud.webp`)을 그림.
- `motioncanvas_pop.tsx`·`motioncanvas_popstart.tsx`: Motion Canvas 3.17 장면. 맞혔을 때 터지는 효과('정답!' 30장 중 15장 → `pop.webp`)와 '시작!' 효과.
- `hyperframes_countdown.html`: HyperFrames 0.10.46 장면(200×200, 20fps, 2.4초). three.js 풍선 + 숫자 + Motion Canvas '시작!' 그림을 한 장면에 넣어 `render --format png-sequence`로 48장 → 26장을 골라 `count.webp`(7칸×4줄).
- 라이브러리(three.min.js·gsap.min.js)와 글꼴(Jua)은 저장소에 넣지 않음. 프로젝트 파일 `교과수학게임/풍선게임_세도구_원본`에 전체가 있음.
- 그림을 바꾸면 webp를 `fx3d/`에 덮어쓰고 `python3 _build/mathgame/build.py` → `apply_content_theme.py`.
