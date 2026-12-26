"""업무 › 개인 자료방(work/library/index.html) — 선생님이 만든 아티팩트를 모아 두는 방. (2026-12-23 선생님 요청)
비밀번호·열림 표시는 개인 업무방과 같은 것(_build/private/build.py의 H·KEY)을 써서, 한쪽을 열면 다른 쪽도 열림.
모양은 개인 업무방 쪽을 그대로 빌려 제목·설명·카드만 바꿈. 넣을 것은 아래 TOP(그림 카드)이나 GROUPS(한 줄 목록)에 한 줄 더하고 다시 빌드.
비공개 아티팩트 링크(만든 사람만 열림)만 넣음 — 소스를 보면 링크가 보이는 '잠긴 문'이라 알려지면 곤란한 것은 넣지 말 것.
사용: python3 _build/library/build.py"""
import base64, html, importlib.util, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'work' / 'library' / 'index.html'
sp = importlib.util.spec_from_file_location('pv', ROOT / '_build/private/build.py')
pv = importlib.util.module_from_spec(sp); sp.loader.exec_module(pv)
q = lambda s: html.escape(s, quote=True)

# 자주 쓰는 큰 모음 — 그림 카드 (그림 cover/<이름>.webp 480x270, 아이콘, 이름, 설명, 주소)
TOP = [
    ('games', '🎮', '3D 게임 모음', '70가지 · 방탈출 31방까지, 1~6학년', 'https://claude.ai/artifact/W8yJCpzUn9H8pKkLQbeWUJ'),
    ('sci', '🧪', '과학 체험 모음', '45가지 · 탐구 실험관과 만들기 공방, 3~6학년', 'https://claude.ai/artifact/1Z3jNJwwUvGarqp77Bi4kB'),
    ('lang', '✏️', '국어 한자 모음', '33가지 · 읽기, 쓰기, 받아쓰기, 속담, 한자, 타자, 1~6학년', 'https://claude.ai/artifact/9pQmSq1YkddvH3DHguhN3K'),
    ('math', '🧩', '수학 탐구 모음', '63가지 · 퍼즐, 교구, 사고력, 마술, 1~6학년', 'https://claude.ai/artifact/7YeyVdixo99yRiFVbXZK9M'),
    ('drill', '➕', '수학 연습 모음', '71가지 · 연산, 일일수학, 게임, 퀴즈쇼, 수학자, 1~6학년', 'https://claude.ai/artifact/2e7o7RruYCPtpYmLRvhMLz'),
    ('music', '🎵', '음악 모음', '47가지 · 음악이론과 감상실, 3~6학년', 'https://claude.ai/artifact/2XGpgUcVgWvYBP7y1qh8JH'),
    ('play', '♞', '두뇌 놀이 모음', '57가지 · 체스, 바둑, 큐브, 판 놀이, 퍼즐, 1~6학년', 'https://claude.ai/artifact/DZc5yzHfq1B6YF8oGeEkxf'),
    ('think', '🌏', '생각 세계시민 모음', '131가지 · 사고전략, 세계시민, 추천도서, 1~6학년', 'https://claude.ai/artifact/NJtX8EJY2ZAjuotQCKQ1LP'),
    ('social', '🗺️', '사회 활동 모음', '48가지 · 학년과 수업 형태로 고르기, 3~6학년', 'https://claude.ai/artifact/Fxoj5gwymDu6LyTatZPojC'),
    ('changche', '📗', '창체 자료실', '안전, 인성, 인권, 다문화, 통일 · 학습지, PPT, 영상', 'https://claude.ai/artifact/3Y5qeKjsKip3TkCZqZzf4m'),
    ('book', '📖', '교과 책 만들기', '178단원 · 배운 낱말로 만드는 작은 책', 'https://claude.ai/artifact/SQe6v1nDN5z6ibTMiMUaT5'),
    ('origami', '🦢', '종이접기 교실', '13가지 · 따라 접기, 안내서, 색종이 도안', 'https://claude.ai/artifact/LZ9fstLm2hMKeHsVW1MX1F'),
]
# 나머지 — 묶음마다 한 줄 목록 (아이콘, 이름, 설명, 주소)
GROUPS = [
    ('수학 설명과 전시', [
        ('🍕', '차근차근 분수', '58차시 · 3-1, 3-2, 4-2', 'https://claude.ai/artifact/XLFz5RNQVgQWGksX96zZCv'),
        ('✖️', '차근차근 곱셈', '30차시 · 2-1 ~ 4-1', 'https://claude.ai/artifact/KoMjMrFQLMDTaa6mMZi4Jo'),
        ('➗', '차근차근 나눗셈', '18차시 · 3-1, 3-2, 4-1', 'https://claude.ai/artifact/7X2b8DSQ1eJuvMwwAztJXW'),
        ('🏛️', '수학 문화관 3D', '걸어 다니며 보는 전시관 16곳, 게임 12개', 'https://claude.ai/artifact/25FbQJsxryXbdz8gdWBR47'),
        ('🖼️', '수학 문화관 평면', '같은 전시관 · 3D가 느린 기기에서', 'https://claude.ai/artifact/FNdUc6z8D6LyXh7Z2znRBY'),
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
    ]),
]
LK = 'target="_blank" rel="noopener"'
pic = lambda c: 'data:image/webp;base64,' + base64.b64encode((Path(__file__).parent / 'cover' / (c + '.webp')).read_bytes()).decode()
top = ''.join(f'<a class="lb-t" href="{q(u)}" {LK}><img src="{pic(c)}" alt=""><span><b>{q(nm)}</b><small>{q(ds)}</small></span></a>' for c, ic, nm, ds, u in TOP)
row = lambda x: f'<li><a href="{q(x[3])}" {LK}><i aria-hidden="true">{x[0]}</i><b>{q(x[1])}</b><small>{q(x[2])}</small></a></li>'
rest = ''.join(f'<section><h2>{q(g)}</h2><ul>{"".join(map(row, L))}</ul></section>' for g, L in GROUPS)
cards = f'<div class="lb-top">{top}</div><div class="lb-g">{rest}</div>'

# 열린 뒤에는 넓게, 한 화면에(2026-12-25·26 선생님 요청): 위는 그림 카드(여섯 칸씩), 아래는 묶음 넷을 한 줄 목록으로
LCSS = '''@media(min-width:700px){main:has(#pvRoom:not([hidden])){max-width:min(1500px,96vw);padding-top:20px;padding-bottom:12px}}
.lb-top{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:18px}
.lb-top a,.lb-g a{color:var(--ink);text-decoration:none;word-break:keep-all}
.lb-t{display:flex;align-items:center;gap:14px;padding:8px;border-radius:14px;background:var(--bg)}
.lb-t img{flex:none;width:104px;height:78px;border-radius:9px;object-fit:cover}
.lb-t b{display:block;font-size:1.06em;line-height:1.3}.lb-t small{display:block;font-size:.8em;line-height:1.45;opacity:.75;margin-top:3px}
.lb-g{columns:2;column-gap:36px;margin-top:26px}.lb-g section{break-inside:avoid;margin-bottom:22px}
.lb-g h2{font-size:1em;margin:0;padding:0 0 7px;border-bottom:2px solid var(--ink)}
.lb-g ul{list-style:none;margin:0;padding:0}.lb-g li{border-bottom:1px solid var(--line)}
.lb-g a{display:grid;grid-template-columns:28px minmax(8.5em,auto) 1fr;gap:0 8px;align-items:center;min-height:44px;padding:4px 6px}
.lb-g i{font-style:normal}.lb-g b{font-size:.95em}.lb-g small{font-size:.8em;line-height:1.4;opacity:.75;text-align:right}
.lb-t:hover b,.lb-g a:hover b{text-decoration:underline;text-underline-offset:4px}.lb-g a:hover{background:var(--bg)}
.lb-t:focus-visible,.lb-g a:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
@media(min-width:1001px){.lb-t{flex-direction:column;align-items:stretch;gap:0;padding:0 0 12px;overflow:hidden}.lb-t img{width:100%;height:auto;aspect-ratio:16/9;border-radius:0}.lb-t span{padding:10px 14px 0}}
@media(max-width:1240px){.lb-top{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:1000px){.lb-top{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){.lb-g{columns:1}}
@media(max-width:640px){.lb-top{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.lb-g a{grid-template-columns:28px 1fr;padding:8px 4px}.lb-g small{grid-column:2;text-align:left}.lb-t img{width:92px;height:69px}}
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
    sys.path.insert(0, str(ROOT / '_build/logo')); import logo; logo.apply(OUT)   # 로고 조각도 바로 다시
    print('만듦:', OUT.relative_to(ROOT))
