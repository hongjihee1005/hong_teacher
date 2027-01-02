"""업무 › 개인 방 › 자료 탭에 넣는 목록 — 선생님이 만든 아티팩트 모음. (2026-12-23 선생님 요청, 2026-12-26 개인 업무방과 한 방으로 합침)
넣을 것은 아래 TOP(그림 카드, 그림 cover/<이름>.webp 480x270)이나 GROUPS(한 줄 목록)에 한 줄 더하고 python3 _build/private/build.py
비공개 아티팩트 링크(만든 사람만 열림)만 넣음 — 소스를 보면 링크가 보이는 '잠긴 문'이라 알려지면 곤란한 것은 넣지 말 것."""
# 자주 쓰는 큰 모음 — 그림 카드 (그림 이름, 아이콘, 이름, 설명, 주소). 아이콘은 이제 화면에 쓰지 않음
TOP = [
    ('games', '🎮', '3D 게임 모음', '83가지와 놀이 설명서, 1~6학년', 'https://claude.ai/artifact/W8yJCpzUn9H8pKkLQbeWUJ'),
    ('sci', '🧪', '과학 체험 모음', '45가지 · 탐구 실험관과 만들기 공방, 3~6학년', 'https://claude.ai/artifact/1Z3jNJwwUvGarqp77Bi4kB'),
    ('steps', '🪜', '차근차근 시리즈', '수학, 과학, 사회 · 목소리와 그림, 1~6학년', '#steps'),
    ('weekend', '🚀', '주말 과학 교실 모음', '44가지 · 3D 체험, 수업 계획, 활동지, 준비 도구, 유아와 초등', 'https://claude.ai/artifact/Sba2mmNifDFyvRZ1mRTHfv'),
    ('lang', '✏️', '국어 한자 모음', '37가지 · 읽기, 쓰기, 받아쓰기, 속담, 한자, 타자, 1~6학년', 'https://claude.ai/artifact/9pQmSq1YkddvH3DHguhN3K'),
    ('math', '🧩', '수학 탐구 모음', '64가지 · 퍼즐, 교구, 사고력, 마술, 1~6학년', 'https://claude.ai/artifact/7YeyVdixo99yRiFVbXZK9M'),
    ('drill', '➕', '수학 연습 모음', '69가지 · 연산, 일일수학, 게임, 퀴즈쇼, 수학자, 1~6학년', 'https://claude.ai/artifact/2e7o7RruYCPtpYmLRvhMLz'),
    ('music', '🎵', '음악 모음', '47가지 · 음악이론과 감상실, 3~6학년', 'https://claude.ai/artifact/2XGpgUcVgWvYBP7y1qh8JH'),
    ('play', '♞', '두뇌 놀이 모음', '57가지 · 체스, 바둑, 큐브, 판 놀이, 퍼즐, 1~6학년', 'https://claude.ai/artifact/DZc5yzHfq1B6YF8oGeEkxf'),
    ('think', '🌏', '생각 세계시민 모음', '131가지 · 사고전략, 세계시민, 추천도서, 1~6학년', 'https://claude.ai/artifact/NJtX8EJY2ZAjuotQCKQ1LP'),
    ('social', '🗺️', '사회 활동 모음', '48가지 · 학년과 수업 형태로 고르기, 3~6학년', 'https://claude.ai/artifact/Fxoj5gwymDu6LyTatZPojC'),
    ('changche', '📗', '창체 자료실', '안전, 인성, 인권, 다문화, 통일 · 학습지, PPT, 영상', 'https://claude.ai/artifact/3Y5qeKjsKip3TkCZqZzf4m'),
    ('book', '📖', '교과 책 만들기', '178단원 · 배운 낱말로 만드는 작은 책', 'https://claude.ai/artifact/SQe6v1nDN5z6ibTMiMUaT5'),
    ('origami', '🦢', '종이접기 교실', '13가지 · 따라 접기, 안내서, 색종이 도안', 'https://claude.ai/artifact/LZ9fstLm2hMKeHsVW1MX1F'),
]
# 방 안의 방 — TOP의 주소가 '#이름'이면 누를 때 이 목록이 열림(2027-01-02 선생님 요청: 차근차근 아래에 과목마다). 꼴은 TOP과 같음
ROOM = {
    'steps': ('차근차근 시리즈', [
        ('steps-math', '', '차근차근 수학 모음', '215차시 · 분수와 분수의 계산, 곱셈, 나눗셈, 소수, 약분과 통분, 시각과 시간, 1~6학년', 'https://claude.ai/artifact/3JiowHyvJ8iPg3aaBBRpAX'),
        ('steps-science', '', '차근차근 과학 모음', '104차시 · 하늘, 힘, 소리, 생물, 땅, 물질, 용액, 전기, 열, 동물과 식물, 3~6학년', 'https://claude.ai/artifact/MrrVAX26ihvkgBdJKoDtix'),
        ('steps-social', '', '차근차근 사회 모음', '52차시 · 지도 28, 경제 12, 민주주의 12, 4~6학년', 'https://claude.ai/artifact/EHeTKQz7NsSxnPU9dDxxuJ'),
    ]),
}
# 나머지 — 묶음마다 한 줄 목록 (아이콘, 이름, 설명, 주소)
GROUPS = [
    ('전시와 탐구', [
        ('🏛️', '수학 문화관 3D', '걸어 다니며 보는 전시관 16곳, 게임 12개', 'https://claude.ai/artifact/25FbQJsxryXbdz8gdWBR47'),
        ('🖼️', '수학 문화관 평면', '같은 전시관 · 3D가 느린 기기에서', 'https://claude.ai/artifact/FNdUc6z8D6LyXh7Z2znRBY'),
        ('🏺', '온라인 박물관', '걸어 다니며 보는 명화, 유물, 음악', 'https://claude.ai/artifact/UNppUoLdLviqQVTX9EJ4yM'),
        ('🦴', '몸속 그림책', '엑스레이 판으로 비춰 보는 뼈, 혈관, 내장 기관', 'https://claude.ai/artifact/PERoaueS36cgGiZgqS6Arx'),
        ('❤️', '우리 몸속 탐험', '혈액이 되어 산소와 영양소 배달하기, 5~6학년', 'https://claude.ai/artifact/7ykEMaNwzTj75J86VDyf2s'),
    ]),
    ('독서골든벨', [
        ('📺', '골든벨 진행판', '대회 화면 · 문제, 시간, 남은 학생 수', 'https://claude.ai/artifact/KFFsZEwa12mFHSdD5usMpZ'),
        ('🎲', '문제 뽑기', '한 문제씩 무작위로 크게 · 공개 링크', 'https://claude.ai/artifact/Y9PdXbMiS1RtqjSPvgsVtU'),
        ('🔔', '문제 풀기', '학생 혼자 연습, 오답 노트 · 공개 링크', 'https://claude.ai/artifact/BqjmFNhy3gMmXbGBeWUmMm'),
        ('🎧', '핵심 듣기', '세 권의 핵심 내용 읽어 주기 · 공개 링크', 'https://claude.ai/artifact/GSDdLvcefasywyCEhMG1xf'),
        ('📝', '세 권 문제 문서', '고구마 꽃 · 배와 항해 이야기 · 아픈 바다 이야기', 'https://claude.ai/artifact/LC8LdC5VSZ5pAx7quwwWFV'),
        ('🐛', '7번 애벌레 30문제', '문제와 정답 문서', 'https://claude.ai/artifact/39w7ZhggQNtATHuPpmd277'),
    ]),
    ('주말 과학 교실', [
        ('🔬', '수업 자료', '유아 22개, 초등 22개 활동', 'https://claude.ai/artifact/VWTqb54vRgcV2hzYc395yd'),
        ('🧺', '월별 준비물 표', '반 인원을 넣으면 필요한 수 계산', 'https://claude.ai/artifact/E3eqCE5XaqbZrYQVSoQTkj'),
        ('💌', '가정 안내문', '168회차 · 배운 것, 집에서 할 놀이, 안전 약속', 'https://claude.ai/artifact/LJABgDske84ebh4kpSUPUM'),
        ('🏅', '도장판과 수료증', '아이마다 한 장, 도장 붙임딱지', 'https://claude.ai/artifact/XoXcLa1xifxCSLpTfFAcit'),
        ('📋', '관찰 기록지', '우리 반 한 장, 아이마다 한 장', 'https://claude.ai/artifact/9m8AXjCCwKV2LFCeKb6vCt'),
    ]),
    ('선생님 도구', [
        ('✅', '생기부 점검 도구', '기재 금지, 중복, 누락 살펴보기', 'https://claude.ai/artifact/5V7VkMrv5u6JweLYK9oujS'),
        ('✏️', '국어 글쓰기 채점 도우미', '3-2 쓰기 활동 피드백 초안', 'https://claude.ai/artifact/AxtazPoAQ3TpTZv3iUubAS'),
        ('🏫', '교실 안 선생님 지킴이', '대신 말해 주는 안내 화면과 목소리', 'https://claude.ai/artifact/PAnDqohveYWx126yVqFE4f'),
        ('⚽', '교실 밖 선생님 지킴이', '줄 서기, 호루라기, 인원 확인, 모이는 시간 · 폰에서', 'https://claude.ai/artifact/Jmj9vFAzUMVAyaFUomAnMf'),
        ('👥', '반편성 도우미', '명단을 읽어 고르게 나누기', 'https://claude.ai/artifact/DjCpRcSsPWnWdHZPwsLM5Z'),
        ('💰', '예산요구서 근거 찾기', '항목마다 편성 지침 근거', 'https://claude.ai/artifact/25fSB51WNca7ynYLwVRVba'),
    ]),
    ('수업 문서', [
        ('🎒', '가방 들어주는 아이 슬라이드', '온책읽기 차시별 화면', 'https://claude.ai/artifact/WMLhvpcvzbVzWVm9XJzsqe'),
        ('📝', '가방 들어주는 아이 활동지', '온책읽기 프로젝트', 'https://claude.ai/artifact/TBgEVMjeY3h5vUc6tkYAwY'),
        ('📖', '가방 들어주는 아이 지도안', '온책읽기 프로젝트', 'https://claude.ai/artifact/KoVnDFCX53vPDHeR7cQbMj'),
        ('🌟', '꿈 발표회 슬라이드', '우리 반 꿈 발표회', 'https://claude.ai/artifact/4cae5EXNfrwYzJ796dgGPf'),
        ('🌙', '꿈 발표회 슬라이드, 별빛', '같은 수업의 다른 모양', 'https://claude.ai/artifact/B4iJ2trmY54A6aNUfUdahN'),
        ('🌕', '추석 수업 슬라이드', '둥근 달이 뜨는 날', 'https://claude.ai/artifact/PAswuQepiTe2DyCM1dS5gv'),
        ('🖨️', '추석 활동지', '3학년, A4 인쇄', 'https://claude.ai/artifact/LWTmbzJg1BijpqSZSW8pxW'),
    ]),
    ('피아노 악보', [
        ('🎹', '라 캄파넬라 전곡', '전곡 편곡', 'https://claude.ai/artifact/ADGv4GAaaJoTgZKzJomPfW'),
        ('🎹', '라 캄파넬라 체르니 30', '체르니 30 수준 편곡', 'https://claude.ai/artifact/CcK7PpQDHZuy4vGuUEPvXx'),
        ('🎹', '쉬운 라 캄파넬라', '쉽게 고친 편곡', 'https://claude.ai/artifact/RBECRTsrbDU59he2Wygj8o'),
    ]),
]
