"""창의수학게임 메뉴(project/creative/index.html)의 갈래 표 만들기 (2026-12-25 선생님 요청 '디자인+메뉴 정교화')

    python3 _build/creative/menu.py     # build.py도 끝에 부름. 여러 번 실행해도 안전(<!--cr-menu--> 사이만 바꿈)

나무 상자 안의 색 테두리 판 넷(갈래)에 퍼즐 그림 스물네 개(2026-12-26 재디자인 — box/). 누르면 바로 게임, 학년을 고르면 맞지 않는 게임은 흐려지고 맞는 단계로 열림.
게임·단계·추천 학년은 build.py의 GAMES, 갈래는 CATS에서 가져옴.
원래 카드 묶음은 .hj-gold로 숨겨 둠 — 수학게임 메뉴의 펼침 목록·따로 사이트가 읽으므로 지우지 말 것."""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))

# 한 줄 소개(지금은 개인 자료방 묶음 _build/library/bundle이 읽음)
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

RIM = dict(num=('#E3A08F', '#FAE6DF'), logic=('#93C4AE', '#E3F1EA'), shape=('#9DB7DF', '#E4ECF8'), plan=('#E5BF6B', '#FBF1D6'))   # 갈래: (테두리, 바닥)
COLS = dict(num=4, logic=2, shape=3, plan=3)
def fnt(text):
    import io, base64
    from fontTools import subset
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; o.head_modified = False; f = subset.load_font(str(ROOT / '_build/play3d/fonts/su-h.woff2'), o); f.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(text=text); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return base64.b64encode(b.getvalue()).decode()

def block():
    """밝은 나무 상자: 갈래마다 색 테두리 판 하나에 퍼즐 그림. 그림 box/art.js(→ art.json), 나무결 box/wood.webp"""
    import base64
    from build import GAMES, CATS
    G = {g['id']: g for g in GAMES}; rd = lambda n: (HERE / 'box' / n).read_text(encoding='utf-8').strip(); art = json.loads(rd('art.json'))
    if set(art) != set(G): sys.exit(f'창의수학게임 메뉴: 그림이 없는 게임 {sorted(set(G) ^ set(art))}')
    def cell(i):
        lv = ''.join(f' data-{l["id"]}="{span(l["rec"])[0]}-{span(l["rec"])[1]}"' for l in G[i]['levels'])
        return f'<a href="{i}.html"{lv}><svg viewBox="0 0 100 100" aria-hidden="true">{art[i]}</svg>{G[i]["title"]}</a>\n'
    trays = ''.join(f'<section class="y" data-c="{c["id"]}" style="--n:{COLS[c["id"]]};--rim:{RIM[c["id"]][0]};--fl:{RIM[c["id"]][1]}"><h2>{c["nm"]}</h2><div class="g">\n' + ''.join(map(cell, c['games'])) + '</div></section>\n' for c in CATS)
    gr = '<button type="button" data-g="0" aria-pressed="true">모든 학년</button>' + ''.join(f'<button type="button" data-g="{n}" aria-pressed="false">{n}학년</button>' for n in range(1, 7))
    wood = 'data:image/webp;base64,' + base64.b64encode((HERE / 'box/wood.webp').read_bytes()).decode()
    css = re.sub(r'&(?=[ .{:])', 'html:not(#z1):not(#z2):not(#z3) body main>#cb', rd('menu.css')).replace('{WOOD}', wood)
    names = json.dumps({g['id']: g['title'] for g in GAMES}, ensure_ascii=False, separators=(',', ':')); digits = ''.join(sorted(set('창의수학게임' + re.sub(r'<[^>]+>', '', ''.join(art.values())))))
    return (f'<!--cr-menu--><style>@font-face{{font-family:cbF;src:url(data:font/woff2;base64,{fnt(digits)}) format("woff2");font-display:block}}#cb text{{font-family:cbF}}\n{css}\n</style>\n<div id="cb"><div class="t"><p aria-hidden="true">창의<br>수학<br>게임</p><a class="go" hidden></a>'
            f'<div class="gr" role="group" aria-label="학년 고르기">{gr}</div></div>\n<div class="b">\n{trays}</div></div>\n<script>\n' + rd('menu.js').replace('/*NAMES*/', names) + '\n</script><!--/cr-menu-->\n')

def main():
    p = ROOT / 'project/creative/index.html'; s = o = p.read_text(encoding='utf-8')
    s = re.sub(r'<!--cr-menu-->.*?<!--/cr-menu-->\n', '', s, flags=re.S)
    i = s.index('<div class="grid g3'); j = s.index('>', i) + 1
    s = s[:i] + block() + '<div class="grid g3 hj-gold">' + s[j:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('창의수학게임 메뉴', '바뀜' if s != o else '그대로')

if __name__ == '__main__': main()
