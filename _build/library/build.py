"""업무 › 개인 자료방(work/library/index.html) — 선생님이 만든 아티팩트를 모아 두는 방. (2026-12-23 선생님 요청)
비밀번호·열림 표시는 개인 업무방과 같은 것(_build/private/build.py의 H·KEY)을 써서, 한쪽을 열면 다른 쪽도 열림.
모양은 개인 업무방 쪽을 그대로 빌려 제목·설명·카드만 바꿈. 넣을 것은 아래 ITEMS에 한 줄 더하고 다시 빌드.
비공개 아티팩트 링크(만든 사람만 열림)만 넣음 — 소스를 보면 링크가 보이는 '잠긴 문'이라 알려지면 곤란한 것은 넣지 말 것.
사용: python3 _build/library/build.py"""
import html, importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'work' / 'library' / 'index.html'
sp = importlib.util.spec_from_file_location('pv', ROOT / '_build/private/build.py')
pv = importlib.util.module_from_spec(sp); sp.loader.exec_module(pv)
q = lambda s: html.escape(s, quote=True)

# (묶음, 아이콘, 이름, 설명, 주소)
ITEMS = [
    ('수학 설명 자료', '🍕', '차근차근 분수', '3-1·3-2·4-2 분수 58차시 · 목소리로 따라 하는 설명', 'https://claude.ai/artifact/XLFz5RNQVgQWGksX96zZCv'),
    ('수학 설명 자료', '✖️', '차근차근 곱셈', '2-1·2-2·3-1·3-2·4-1 곱셈 30차시', 'https://claude.ai/artifact/KoMjMrFQLMDTaa6mMZi4Jo'),
    ('수학 설명 자료', '➗', '차근차근 나눗셈', '3-1·3-2·4-1 나눗셈 18차시', 'https://claude.ai/artifact/7X2b8DSQ1eJuvMwwAztJXW'),
    ('수학 문화관', '🏛️', '온라인 수학 문화관 3D', '걸어 다니며 보는 수학 전시관 16곳 · 미션과 도장, 게임 12개', 'https://claude.ai/artifact/25FbQJsxryXbdz8gdWBR47'),
    ('수학 문화관', '🖼️', '온라인 수학 문화관 (평면)', '같은 전시관 16곳과 게임 12개 · 3D가 느린 기기에서', 'https://claude.ai/artifact/FNdUc6z8D6LyXh7Z2znRBY'),
    ('사회 활동 자료', '🗺️', '초등 사회 활동 마흔여덟 가지', '3~6학년 사회 활동 48개 · 학년과 수업 형태로 골라 보기', 'https://claude.ai/artifact/Fxoj5gwymDu6LyTatZPojC'),
    ('교과 활동 자료', '🎮', '3D 게임 모음', '1~6학년 3D 게임 70가지 · 수학·과학·국어·한자·영어·사회·역사·안전·음악과 방탈출 31방', 'https://claude.ai/artifact/W8yJCpzUn9H8pKkLQbeWUJ'),
    ('교과 활동 자료', '🧪', '과학 체험 모음', '3~6학년 45가지 · 탐구 실험관·체험관 32, 만들기 공방 13', 'https://claude.ai/artifact/1Z3jNJwwUvGarqp77Bi4kB'),
    ('교과 활동 자료', '🧩', '수학 탐구 모음', '1~6학년 63가지 · 퍼즐, 교구, 사고력, 마술, 어림, 생활 속 수학, 미술, 코딩', 'https://claude.ai/artifact/7YeyVdixo99yRiFVbXZK9M'),
    ('교과 활동 자료', '📖', '교과 책 만들기', '1~6학년 국어·사회·수학·과학·영어·통합 178단원 · 배운 낱말로 만드는 작은 책', 'https://claude.ai/artifact/SQe6v1nDN5z6ibTMiMUaT5'),
    ('교과 활동 자료', '📗', '창체 자료실', '1~6학년 안전·인성·인권·다문화·통일 등 차시별 학습지, PPT, 영상', 'https://claude.ai/artifact/3Y5qeKjsKip3TkCZqZzf4m'),
    ('교과 활동 자료', '🦢', '종이접기 교실', '1~6학년 13가지 · 따라 접기, 안내서, 색종이 도안', 'https://claude.ai/artifact/LZ9fstLm2hMKeHsVW1MX1F'),
    ('독서골든벨 화면', '📺', '골든벨 진행판', '대회 화면 · 문제 고르기, 제한 시간, 정답 공개, 남은 학생 수', 'https://claude.ai/artifact/KFFsZEwa12mFHSdD5usMpZ'),
    ('독서골든벨 화면', '🎲', '골든벨 문제 뽑기', '한 문제씩 무작위로 크게 · 새 문제 만들기 (공개 링크)', 'https://claude.ai/artifact/Y9PdXbMiS1RtqjSPvgsVtU'),
    ('독서골든벨 화면', '🔔', '골든벨 문제 풀기', '학생 혼자 연습 · 바로 채점, 오답 노트 (공개 링크)', 'https://claude.ai/artifact/BqjmFNhy3gMmXbGBeWUmMm'),
    ('독서골든벨 화면', '🎧', '골든벨 핵심 듣기', '세 권의 핵심 내용을 읽어 주기 (공개 링크)', 'https://claude.ai/artifact/GSDdLvcefasywyCEhMG1xf'),
    ('독서골든벨 문제 문서', '📝', '세 권 문제 문서', '고구마 꽃 · 배와 항해 이야기 · 아픈 바다 이야기', 'https://claude.ai/artifact/LC8LdC5VSZ5pAx7quwwWFV'),
    ('독서골든벨 문제 문서', '🐛', '7번 애벌레 30문제', '나는 3학년 2반 7번 애벌레 · 문제와 정답 문서', 'https://claude.ai/artifact/39w7ZhggQNtATHuPpmd277'),
    ('주말 과학 자료', '🔬', '주말 과학 교실 수업 자료', '유아 22개·초등 22개 활동 · 3D 체험, 수업 계획, 활동지', 'https://claude.ai/artifact/VWTqb54vRgcV2hzYc395yd'),
    ('주말 과학 자료', '🧺', '월별 준비물 표', '유아·초등 주말 과학 44개 활동 · 반 인원을 넣으면 필요한 수 계산', 'https://claude.ai/artifact/E3eqCE5XaqbZrYQVSoQTkj'),
    ('주말 과학 자료', '💌', '가정 안내문', '168회차마다 배운 것 · 집에서 할 놀이 · 안전 약속, 반 쪽 인쇄', 'https://claude.ai/artifact/LJABgDske84ebh4kpSUPUM'),
    ('주말 과학 자료', '🏅', '도장판과 수료증', '반과 기간을 고르면 아이마다 한 장 · 도장 붙임딱지', 'https://claude.ai/artifact/XoXcLa1xifxCSLpTfFAcit'),
    ('주말 과학 자료', '📋', '관찰 기록지', '회차마다 볼 모습 세 가지 · 우리 반 한 장, 아이마다 한 장', 'https://claude.ai/artifact/9m8AXjCCwKV2LFCeKb6vCt'),
    ('선생님 도구', '✅', '생기부 점검 도구', '2026학년도 · 기재 금지·중복·누락 살펴보기, 출결 확인, 점검표 인쇄', 'https://claude.ai/artifact/5V7VkMrv5u6JweLYK9oujS'),
    ('선생님 도구', '✏️', '국어 글쓰기 채점 도우미', '3-2 국어 쓰기 활동 · 지도서 기준 피드백 초안, 번호로만 입력', 'https://claude.ai/artifact/AxtazPoAQ3TpTZv3iUubAS'),
]

groups = []
for g, *_ in ITEMS:
    if g not in groups: groups.append(g)
def group(g):
    its = [x for x in ITEMS if x[0] == g]
    return (f'<section class="lb-g" style="--n:{len(its)}"><h2 class="lb-h">{q(g)}</h2><div class="lb-c">' + ''.join(
        f'<a class="go sub" href="{q(u)}" target="_blank" rel="noopener"><b>{ic} {q(nm)}</b><small>{q(ds)}</small></a>'
        for _, ic, nm, ds, u in its) + '</div></section>')
cards = '<div class="lb-w">' + ''.join(map(group, groups)) + '</div>'

# 열린 뒤에는 넓게 — 묶음은 자리가 되면 나란히, 카드는 가로로 여러 개(2026-12-25 선생님 요청: 한 화면에서 보기)
LCSS = '''@media(min-width:700px){main:has(#pvRoom:not([hidden])){max-width:min(1600px,96vw);padding-top:20px;padding-bottom:12px}}
.lb-w{display:flex;flex-wrap:wrap;gap:18px 14px;margin-top:16px}
.lb-g{flex:var(--n) 1 calc(var(--n)*200px + (var(--n) - 1)*14px);min-width:min(100%,200px);max-width:100%}
.lb-h{font-size:1em;margin:0 0 8px;opacity:.75}
.lb-c{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px}
.lb-c .go{margin:0;padding:14px 16px;border-radius:14px;border-width:2px;word-break:keep-all}
'''

s = pv.PAGE
s = s.replace('<title>개인 업무방 · 업무</title>', '<title>개인 자료방 · 업무</title>')
s = s.replace('<h1>🔐 개인 업무방</h1>', '<h1>🗂️ 개인 자료방</h1>')
s = s.replace('선생님 혼자 쓰는 업무 메뉴를 모아 둔 곳이에요.', '선생님이 만든 자료(아티팩트)를 모아 둔 곳이에요.')
s = s.replace("누르면 열려요. 넣고 싶은 업무가 생기면 Claude에게 '개인 업무방에 ○○ 넣어 줘'라고 하세요.",
              "누르면 새 창에서 열려요(선생님 계정에서만 열림). 새 자료가 생기면 Claude에게 '개인 자료방에 ○○ 넣어 줘'라고 하세요.")
s = s.replace('</style>', LCSS + '</style>', 1)
i, j = s.index('<section id="pvRoom" hidden>'), s.index('<button class="pv-out"')
head = s[i:j]; k = head.index('</p>') + 4
s = s[:i] + head[:k] + '\n' + cards + '\n' + s[j:]
for a in ('개인 자료방 · 업무', '🗂️ 개인 자료방', '아티팩트', 'KoMjMrFQ'): assert a in s, a

if __name__ == '__main__':
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(s, encoding='utf-8')
    print('만듦:', OUT.relative_to(ROOT))
