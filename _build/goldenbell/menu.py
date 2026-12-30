#!/usr/bin/env python3
"""독서골든벨 책 고르기(project/goldenbell/index.html)의 책 판 — <!--gb-menu--> 사이만 바꿈(2026-12-26 재디자인). 책 하나에 '학생 참여'와 '선생님 방 만들기'가 함께.
원래 카드 두 묶음은 .hj-gold로 화면에서만 숨김(펼침 메뉴가 읽음 — 지우지 말 것). 그림은 앱 저장소 golden-bell-manbok/art3d에서 옮겨 온 것.
책을 더하면 BOOK에 한 줄 + 숨긴 카드 + img. python3 _build/goldenbell/menu.py → python3 _build/theme/apply_theme.py project/goldenbell/index.html"""
import re, pathlib
F = pathlib.Path(__file__).resolve().parents[2] / 'project/goldenbell/index.html'; U = 'https://hongjihee1005.github.io/golden-bell-manbok/'
BOOK = [  # (폴더, 제목, 지은이·출판사, 덧붙임, 바탕, 글자, 단추, 그림, 잠김)
    ('', '만복이네 떡집', '김리리 글', '문제 두 묶음 100개', '#F8E3CF', '#3A2418', '#B8472A', 'manbok', 0),
    ('caterpillar/', '나는 3학년 2반 7번 애벌레', '김원아 글, 창비', '문제 50개', '#DCEDC8', '#1E3318', '#2F7A2E', 'caterpillar', 0),
    ('seokppong/', '기호 3번 안석뽕', '진형민 글, 창비', '문제 50개', '#D5E5F7', '#14243F', '#1F56A8', 'seokppong', 0),
    ('moonlight/', '한밤중 달빛 식당', '이분희 글, 비룡소', '문제 50개', '#332C6E', '#FFFFFF', '#FFCF52', 'moonlight', 0),
    ('wrongleader/', '잘못 뽑은 반장', '이은재 글, 주니어김영사', '문제 50개', '#D3EADF', '#17352A', '#1F7A5A', 'wrongleader', 0),
]
B = 'html:not(#a):not(#b):not(#c) body main '
CSS = f'''
{B}h2.hj-gold{{display:none!important}}
{B}.gb{{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px;margin:0 0 30px;padding:0;list-style:none}}
{B}.gb>li{{grid-column:span 2;display:flex;flex-direction:column;position:relative;overflow:hidden;border-radius:16px;background:var(--b);color:var(--i)}}{B}.gb>li:nth-child(n+4){{grid-column:span 3}}
{B}.gb img{{display:block;width:100%;height:clamp(200px,20vw,330px);object-fit:contain;padding:14px 10px 0;box-sizing:border-box;transition:transform .25s}}{B}.gb>li:hover img{{transform:scale(1.03)}}
{B}.gb-t{{padding:4px 24px 0}}{B}.gb-t strong{{display:block;font-size:clamp(22px,1.9vw,30px);font-weight:800;line-height:1.25;letter-spacing:-.03em;text-wrap:balance}}{B}.gb-t span{{display:block;margin-top:5px;font-size:16px;opacity:.85}}
{B}.gb-b{{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding:16px 24px 22px}}{B}.gb-b a{{flex:1 1 auto;display:flex;align-items:center;justify-content:center;min-height:52px;padding:0 16px;border-radius:10px;color:inherit;font-size:17.5px;font-weight:700;text-decoration:none;box-shadow:inset 0 0 0 1.5px color-mix(in srgb,currentColor 45%,transparent)}}{B}.gb-b a.s{{background:var(--c);color:var(--k);font-weight:800;box-shadow:none}}{B}.gb-b a:hover{{filter:brightness(1.08);box-shadow:inset 0 0 0 2px currentColor}}
{B}.gb-h{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 34px;margin:0 0 10px;padding:0;list-style:none;counter-reset:g}}{B}.gb-h li{{counter-increment:g;padding:14px 0 0 44px;position:relative;font-size:17px;line-height:1.55;border-top:3px solid var(--c-ink,#14213d)}}{B}.gb-h li::before{{content:counter(g);position:absolute;left:6px;top:7px;font-size:30px;font-weight:800;line-height:1.3}}{B}.gb-h b{{display:block;font-size:19px}}
@media (max-width:1000px){{{B}.gb>li,{B}.gb>li:nth-child(n+4){{grid-column:span 3}}{B}.gb>li:last-child:nth-child(odd){{grid-column:1/-1}}}}
@media (max-width:640px){{{B}.gb>li:nth-child(n){{grid-column:1/-1}}{B}.gb img{{height:220px}}{B}.gb-h{{grid-template-columns:1fr;gap:14px}}}}'''
li = ''.join(f'<li style="--b:{b};--i:{i};--c:{c};--k:{"#25204A" if c == "#FFCF52" else "#fff"}"><img src="img/{g}.webp" alt="" width="1200" height="1000"{" loading=lazy" if n > 2 else ""}><div class="gb-t"><strong>{t}</strong><span>{w}, {m}</span></div><div class="gb-b">' +
    (f'<a href="{U}{d}">비밀번호 넣고 열기</a>' if lk else f'<a class="s" href="{U}{d}" aria-label="{t} 학생으로 참여하기">학생 참여하기</a><a href="{U}{d}?host=1" aria-label="{t} 선생님 방 만들기">선생님 방 만들기</a>') + '</div></li>' for n, (d, t, w, m, b, i, c, g, lk) in enumerate(BOOK))
blk = f'''<!--gb-menu--><style>{CSS}</style><ul class="gb">{li}</ul><ol class="gb-h"><li><b>선생님이 방을 만들어요</b>교실 큰 화면에서 책의 '선생님 방 만들기'를 누르면 방 번호와 QR 코드가 나와요.</li><li><b>학생이 들어와요</b>각자 기기로 같은 책을 열고 방 번호 여섯 자리와 이름을 넣어요.</li><li><b>함께 풀어요</b>큰 화면의 문제를 보고 내 기기로 답해요. 마칠 때까지 선생님 화면을 닫지 마세요.</li></ol><!--/gb-menu-->\n'''
s = o = F.read_text(encoding='utf-8'); s = re.sub(r'<!--gb-menu-->.*?<!--/gb-menu-->\n', '', s, flags=re.S)
s = re.sub(r'<h2(?: class="hj-gold")?>', '<h2 class="hj-gold">', s); s = re.sub(r'<div class="grid g3 three(?: hj-gold)?">', '<div class="grid g3 three hj-gold">', s)
i = s.index('<h2 class="hj-gold">'); s = s[:i] + blk + s[i:]
if s != o: F.write_text(s, encoding='utf-8')
print('골든벨 메뉴', '바뀜' if s != o else '그대로')
