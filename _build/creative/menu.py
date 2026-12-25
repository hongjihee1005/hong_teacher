"""창의수학게임 메뉴(project/creative/index.html)의 갈래 표 만들기 (2026-12-25 선생님 요청 '디자인+메뉴 정교화')

    python3 _build/creative/menu.py     # build.py도 끝에 부름. 여러 번 실행해도 안전(<!--cr-menu--> 사이만 바꿈)

학년 밑줄 탭(모든 게임 · 1~6학년) → 네 갈래 판 → 게임마다 쉬움·보통·도전 칸(추천 학년, 이 기기에서 푼 만큼 막대). 칸을 누르면 그 단계로 바로 감.
학년을 고르면 그 학년에 맞는 단계가 있는 게임만 남음. 게임·단계·추천 학년은 build.py의 GAMES, 갈래는 CATS에서 가져옴.
원래 카드 묶음은 .hj-gold로 숨겨 둠 — 수학게임 메뉴의 펼침 목록·따로 사이트가 읽으므로 지우지 말 것."""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))

# 한 줄 소개(좁은 칸에서 한 줄에 들어가게 짧게)
SHORT = dict(magic='줄마다 합이 모두 같게', make='수 카드로 목표 수 만들기', pyramid='아래 두 벽돌의 합이 위 벽돌', kakuro='칸의 합이 실마리 수가 되게', kenken='묶음의 계산을 맞추기',
             match='성냥개비를 옮겨 맞는 식으로', pizza='주문만큼 조각 담기', frog='뛰어 세어 연잎에 닿기', path='1부터 이웃 칸으로 잇기', balance='저울로 모양의 무게 추리',
             baseball='힌트로 숨은 수 맞히기', nonogram='숫자 실마리로 그림 칠하기', tangram='일곱 조각으로 모양 채우기', pento='다섯 칸 조각으로 판 채우기', blocks='보이는 모양대로 쌓기',
             mirror='나머지 반쪽 칠하기', laser='거울로 빛을 목표까지', net='머릿속으로 접어 보기', hanoi='원판을 모두 옮기기', water='원하는 양의 물 만들기',
             river='약속을 지키며 건너기', slide='조각을 밀어 차례대로', nim='마지막 돌을 노리는 대결', lights='이웃까지 바뀌는 불 끄기')

def icons():
    """메뉴 덮개의 선 아이콘(_build/theme/icons.js)에서 이모지 → 그림"""
    s = (ROOT / '_build/theme/icons.js').read_text(encoding='utf-8')
    P = dict(re.findall(r"\b(\w+):'(<[^']*)'", s)); E = {}
    for k, v in re.findall(r"\bm\('(\w+)','([^']*)'\)", s):
        for c in v.split(): E[c.replace('\ufe0f', '')] = k
    return lambda e: P[E[e.replace('\ufe0f', '')]]

def span(rec):
    n = [int(x) for x in re.findall(r'\d', rec)]; return n[0], n[-1]

def block():
    from build import GAMES, CATS
    import scenes
    G = {g['id']: g for g in GAMES}; ic = icons()
    svg = lambda d: f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
    def row(i):
        g = G[i]; data = json.loads((HERE / 'data' / f'{i}.json').read_text(encoding='utf-8')); c = ''
        for l in g['levels']:
            a, b = span(l['rec'])
            c += (f'<a class="cm-l {l["id"]}" href="{i}.html#{l["id"]}-1" data-lv="{l["id"]}" data-n="{len(data[l["id"]])}" data-a="{a}" data-b="{b}" aria-label="{g["title"]} {l["nm"]}, 추천 {l["rec"]}">'
                  f'<span>{l["rec"].replace("학년", "<em>학년</em>")}</span><i><i></i></i></a>')
        return f'<li class="cm-r" data-g="{i}"><a class="cm-n" href="{i}.html"><span class="cm-i" style="--c:{scenes.tone(g["acc"], 4.6)}">{svg(ic(g["ico"]))}</span><span><b>{g["title"]}</b><small>{SHORT[i]}</small></span></a><div class="cm-ls">{c}</div></li>\n'
    sudoku = (f'<li class="cm-r" data-g="sudoku"><a class="cm-n" href="../../break/sudoku/index.html"><span class="cm-i">{svg(ic("🧩"))}</span><span><b>스도쿠</b><small>줄마다 같은 수는 한 번씩</small></span></a>'
              '<div class="cm-ls"><a class="cm-l cm-w" href="../../break/sudoku/index.html" data-a="1" data-b="6" aria-label="스도쿠, 1~6학년 학년마다 30문제"><span>1~6학년 · 학년마다 30문제</span></a></div></li>\n')
    def cat(c):
        rows = ''.join(map(row, c['games'])) + (sudoku if c['id'] == 'logic' else '')
        return (f'<section class="cm-c" aria-labelledby="cm-{c["id"]}"><div class="cm-h"><div><h2 id="cm-{c["id"]}">{c["nm"]}</h2><p>{c["de"]}</p></div>'
                f'<div class="cm-ls" aria-hidden="true"><span class="easy">쉬움</span><span class="normal">보통</span><span class="hard">도전</span></div></div>\n<ul>\n{rows}</ul></section>\n')
    tabs = '<button type="button" role="tab" data-gr="0" aria-selected="true">모든 게임</button>' + ''.join(f'<button type="button" role="tab" data-gr="{n}" aria-selected="false">{n}학년</button>' for n in range(1, 7))
    rd = lambda n: (HERE / n).read_text(encoding='utf-8').strip()
    names = json.dumps({g['id']: g['title'] for g in GAMES}, ensure_ascii=False, separators=(',', ':'))
    return ('<!--cr-menu--><style>\n' + rd('menu.css') + '\n</style>\n<div class="cm" id="cm">\n'
            f'<div class="cm-t" role="tablist" aria-label="학년 고르기">{tabs}</div>\n'
            '<div class="cm-s"><p id="cmS" aria-live="polite">단계 단추를 누르면 바로 시작해요. 숫자는 추천 학년이에요.</p><a id="cmGo" hidden></a></div>\n'
            '<div class="cm-g"><div>\n' + cat(CATS[0]) + cat(CATS[1]) + '</div><div>\n' + cat(CATS[2]) + cat(CATS[3]) + '</div></div>\n</div>\n'
            '<script>\n' + rd('menu.js').replace('/*NAMES*/', names) + '\n</script><!--/cr-menu-->\n')

def main():
    p = ROOT / 'project/creative/index.html'; s = o = p.read_text(encoding='utf-8')
    s = re.sub(r'<!--cr-menu-->.*?<!--/cr-menu-->\n', '', s, flags=re.S)
    i = s.index('<div class="grid g3'); j = s.index('>', i) + 1
    s = s[:i] + block() + '<div class="grid g3 hj-gold">' + s[j:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('창의수학게임 메뉴', '바뀜' if s != o else '그대로')

if __name__ == '__main__': main()
