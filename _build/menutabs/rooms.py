"""과목방(gradeN/과목/index.html) 카드를 수업 → 연습 → 놀이·활동 → 영상 묶음으로 나눔(2026-12-26 선생님 요청 '전체적으로 메뉴 다시 한번 정리').
묶음 규칙은 학년 길잡이 '더 보기'와 같은 _build/theme/apply_theme.py의 gkind(). 과목방에 카드를 더하면 아무 묶음에나 넣고 이 스크립트를 돌리면 제자리로 감.
  python3 _build/menutabs/rooms.py && python3 _build/theme/apply_theme.py     (여러 번 돌려도 같음)"""
import re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(ROOT / '_build/theme'))
import apply_theme as T
CARD = re.compile(r'<a class="(?:hj-tonly )?card room[^"]*"[^>]*>.*?</a>', re.S)
NAME = {'수업': '📖 수업', '연습': '✏️ 연습', '활동': '🎲 놀이·활동', '영상': '🎬 영상'}

def one(p):
    s = o = p.read_text('utf-8'); a = s.find('<!--/hj-hero-->') + len('<!--/hj-hero-->'); b = s.find('<footer', a)
    body = T.WRAP.sub(lambda m: m[1], s[a:b]); cards = [m[0] for m in CARD.finditer(body)]
    if a < 20 or not cards: return
    left = re.sub(r'<h2 class="sec-h">.*?</h2>|<div class="grid[^"]*">|</div>|\s+', '', CARD.sub('', body), flags=re.S)
    if left: sys.exit(f'{p}: 카드가 아닌 내용이 있어 멈춤 — {left[:200]}')
    G = {k: [] for k in NAME}
    for c in cards:
        G[T.gkind(T.clean(re.search(r'class="nm">(.*?)</span>', c, re.S)[1]))].append(c)
    # 수업은 교과서 1·2학기 → 홍지희 선생님 버전 1·2학기 → 선생님용
    def sem(c):
        n = T.clean(re.search(r'class="nm">(.*?)</span>', c, re.S)[1]); return (0 if '학기' in n else 2) + ('홍지희' in n), n
    G['수업'].sort(key=sem)
    # 활동은 그 과목 것 → 3D 체험관 → 교과 책 만들기
    G['활동'].sort(key=lambda c: 2 if 'subjbook/' in c else 1 if 'play3d/' in c else 0)
    order = [k for k in NAME if G[k]]
    if all('room wait' in c for c in G['수업']): order.sort(key=lambda k: k == '수업')   # 수업이 모두 준비 중이면 맨 뒤로
    out = ''.join(f'\n<h2 class="sec-h">{NAME[k]}</h2>\n<div class="grid list">\n' + '\n'.join(G[k]) + '\n</div>' for k in order) + '\n'
    s = s[:a] + out + s[b:]
    if s != o: p.write_text(s, 'utf-8'); print('정리', p.relative_to(ROOT), {k: len(v) for k, v in G.items()})

if __name__ == '__main__':
    for n in range(1, 7):
        for d in ('korean', 'math', 'social', 'science'): one(ROOT / f'grade{n}/{d}/index.html')
