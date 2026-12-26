#!/usr/bin/env python3
"""쉬는 시간 › 판 놀이 페이지 만들기 (오목·바둑 2026-10-07, 사목·오셀로·장기 2026-10-08)

    python3 _build/board/build.py      # break/board/omok.html · baduk.html · connect4.html · othello.html · janggi.html

규칙·인공지능 omok_engine.js(makeOmok)·baduk_engine.js(makeBaduk) — 화면에 넣고, 같은 글을 웹 워커로도 돌림(ENG_SRC).
화면 board.js·board.css(오목·바둑), 사목·오셀로·장기는 공통 화면 play.js·play.css + 판 그리기 <게임>_view.js + 엔진 <게임>_engine.js, 판 놀이만의 모양 table.css(board.css·play.css는 수학 보드게임과 함께 씀),
위 막대·글꼴·공통 도구는 _build/break/(공통 덮개는 입히지 않음), 시작 화면 그림은 _build/break/cover/board-<게임>.webp(찍기 _build/break/covers.js). 단계표는 아래 LEVELS.
고친 뒤 루트에서 python3 _build/logo/logo.py. 메뉴 break/board/index.html의 그림 묶음은 _build/break/menu.py.
"""
import base64, re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit
OUT = ROOT / 'break' / 'board'

OMOK = [dict(name=n, info=i, t=t) for n, i, t in [
    ('새싹', '가끔 실수하는 인공지능', 30), ('떡잎', '4는 거의 꼭 막아요', 30), ('꽃봉오리', '3도 막기 시작해요', 30), ('꽃', '공격과 수비를 함께 봐요', 25), ('열매', '두 줄 공격(4·3)을 노려요', 25),
    ('나무', '이기는 연속 4를 찾아요', 25), ('숲', '내 필승 수를 미리 막아요', 20), ('산', '더 멀리 읽어요', 20), ('하늘', '아주 멀리 읽어요', 15), ('별', '가장 강한 단계', 15)]]
BADUK = [
    dict(name='따먹기 첫걸음', info='7줄 · 돌 1개 먼저 잡기', n=7, goal=1, komi=0, it=40, rnd=.35, t=30),
    dict(name='따먹기 셋', info='7줄 · 돌 3개 먼저 잡기', n=7, goal=3, komi=0, it=300, rnd=.1, t=30),
    dict(name='따먹기 다섯', info='9줄 · 돌 5개 먼저 잡기', n=9, goal=5, komi=0, it=1200, rnd=0, t=30),
    dict(name='9줄 바둑 입문', info='9줄 · 집 많은 쪽 승 · 덤 없음', n=9, goal=0, komi=0, it=400, rnd=.15, t=45),
    dict(name='9줄 바둑 초급', info='9줄 · 덤 없음', n=9, goal=0, komi=0, it=900, rnd=0, t=45),
    dict(name='9줄 바둑 중급', info='9줄 · 덤 없음', n=9, goal=0, komi=0, it=1800, rnd=0, t=45),
    dict(name='9줄 바둑 덤', info='9줄 · 백 덤 6.5', n=9, goal=0, komi=6.5, it=3000, rnd=0, t=40),
    dict(name='9줄 바둑 고급', info='9줄 · 덤 6.5', n=9, goal=0, komi=6.5, it=5000, rnd=0, t=40),
    dict(name='9줄 바둑 고수', info='9줄 · 덤 6.5', n=9, goal=0, komi=6.5, it=8000, rnd=0, t=30),
    dict(name='9줄 바둑 최강', info='9줄 · 덤 6.5 · 가장 강해요', n=9, goal=0, komi=6.5, it=12000, rnd=0, t=30)]
for L in BADUK: L['ms'] = 4500

def lv(rows): return [dict(name=n, info=i, t=t) for n, i, t in rows]
C4 = lv([('새싹', '아무 데나 넣어요(가끔 이기는 수도)', 20), ('떡잎', '이기는 수는 꼭 둬요', 20), ('꽃봉오리', '내가 이기려는 수를 막아요', 20), ('꽃', '세 수 앞을 봐요', 15), ('열매', '네 수 앞을 봐요', 15),
         ('나무', '다섯 수 앞을 봐요', 15), ('숲', '여섯 수 앞을 봐요', 12), ('산', '여덟 수 앞을 봐요', 12), ('하늘', '열 수 앞까지 봐요', 10), ('별', '시간 안에서 가장 멀리 읽어요', 10)])
OTHELLO = lv([('새싹', '아무 데나 둬요', 30), ('떡잎', '좋은 자리를 조금 알아요', 30), ('꽃봉오리', '모서리를 좋아해요', 30), ('꽃', '두 수 앞을 봐요', 25), ('열매', '세 수 앞 · 끝 6칸은 정확히', 25),
              ('나무', '네 수 앞 · 끝 8칸은 정확히', 25), ('숲', '여섯 수 앞 · 끝 12칸은 정확히', 20), ('산', '일곱 수 앞 · 끝 14칸', 20), ('하늘', '여덟 수 앞 · 끝 16칸', 20), ('별', '가장 강한 단계', 20)])
JANGGI = lv([('새싹', '아무 말이나 움직여요', 60), ('떡잎', '잡을 수 있으면 잡아요', 60), ('꽃봉오리', '잡히는 말도 조금 살펴요', 60), ('꽃', '두 수 앞을 봐요', 50), ('열매', '두 수 앞 · 흔들림 없음', 50),
             ('나무', '세 수 앞을 봐요', 45), ('숲', '세 수 앞 · 더 꼼꼼히', 45), ('산', '네 수 앞을 봐요', 40), ('하늘', '다섯 수 앞을 봐요', 40), ('별', '가장 강한 단계', 40)])
PAGES = [
 dict(id='omok', title='오목', ico='⚫', acc='#2B2B2B', eng='omok_engine.js', levels=OMOK, rec='모든 학년 · 인공지능과 10단계 · 친구와 둘이',
      desc='가로·세로·대각선으로 내 돌 다섯 개를 먼저 이으면 이겨요. 인공지능과 1단계부터 차례로 겨루거나 친구와 둘이 둬요.',
      how=['🤖 인공지능과: 나는 흑(먼저), 인공지능은 백. 한 수씩 번갈아 두고, 내 차례에는 한 수 시간(30초 → 15초)이 있어요. 시간이 다 되면 그 판은 져요.',
           '이기면 다음 단계가 열려요(기록은 이 기기에만). 단계가 오를수록 인공지능이 더 잘 막고, 이기는 수를 더 멀리 읽어요.',
           '쌍삼(3·3) 금지: 한 수로 ‘열린 3’이 두 줄 생기는 자리에는 둘 수 없어요(인공지능도 같아요). 친구와 둘이 할 때는 끌 수 있어요.',
           '👫 친구와 둘이: 한 화면에서 번갈아 두고, 한 수 시간(없음·20·30·60초)과 무르기가 있어요.'],
      ideas=['쉬는 시간 오목 토너먼트 — 이긴 사람끼리 다시 대결.', '인공지능에게 진 판을 친구와 다시 둬 보며 어디서 막아야 했는지 이야기하기.']),
 dict(id='baduk', title='바둑', ico='⚪', acc='#8A5A1F', eng='baduk_engine.js', levels=BADUK, rec='모든 학년 · 따먹기 바둑 → 9줄 바둑',
      desc='1~3단계는 돌을 먼저 잡으면 이기는 따먹기 바둑, 4~10단계는 집을 더 많이 짓는 9줄 바둑이에요. 친구와 둘이 13줄 바둑도 둘 수 있어요.',
      how=['돌은 줄이 만나는 점에 둬요. 상대 돌의 숨 쉴 곳(활로)을 모두 막으면 그 돌을 잡아요.',
           '스스로 잡히는 자리, 방금 따낸 자리를 바로 다시 따내는 ‘패’는 둘 수 없어요(화면에 알려 줘요).',
           '9줄 바둑은 더 둘 곳이 없으면 ‘통과’를 눌러요. 두 사람(나와 인공지능)이 모두 통과하면 집을 세요: 판 위의 내 돌 + 내가 둘러싼 집(죽은 돌은 저절로 찾아 줘요). 덤은 나중에 두는 백에게 더하는 점수예요.',
           '🤖 인공지능과: 나는 흑, 한 수 시간이 있어요(시간이 다 되면 그 판은 져요). 이기면 다음 단계가 열려요.',
           '👫 친구와 둘이: 따먹기(7줄·9줄)·9줄·13줄 바둑, 덤과 한 수 시간을 골라요. 집을 셀 때 죽은 돌이 틀렸으면 그 돌을 눌러 바꿔요.'],
      ideas=['따먹기 바둑으로 ‘단수’(활로가 하나 남은 상태) 개념 익히기.', '9줄 바둑이 끝나면 집 세는 화면을 보며 우리 집과 상대 집을 함께 세어 보기.']),
 dict(id='connect4', title='사목', ico='🔴', acc='#2E63C8', eng='c4_engine.js', make='makeC4', view='c4_view.js', levels=C4, rec='모든 학년 · 인공지능과 10단계 · 친구와 둘이',
      desc='세로로 선 판 위에서 돌을 떨어뜨려, 가로·세로·대각선으로 내 돌 네 개를 먼저 이으면 이겨요.',
      how=['돌은 세로줄을 골라 넣어요. 넣은 돌은 그 줄의 가장 아래 빈칸까지 떨어져요.',
           '가로·세로·대각선 어느 쪽이든 내 돌 네 개를 한 줄로 먼저 이으면 이겨요. 판이 꽉 차면 비겨요.',
           '🤖 인공지능과: 나는 빨강(먼저), 인공지능은 노랑. 내 차례에는 한 수 시간(20초 → 10초)이 있고, 시간이 다 되면 그 판은 져요. 이기면 다음 단계가 열려요.',
           '👫 친구와 둘이: 한 화면에서 번갈아 넣고, 한 수 시간(없음·10·20·30초)과 무르기가 있어요.'],
      ideas=['‘상대가 다음에 이기는 자리’를 먼저 찾는 연습 — 두 수 앞을 생각하는 힘.', '이긴 판의 마지막 네 돌이 어느 방향(가로·세로·대각선)이었는지 모둠별로 세어 보기.']),
 dict(id='othello', title='오셀로', ico='🔘', acc='#2E8B57', eng='othello_engine.js', make='makeOthello', view='othello_view.js', levels=OTHELLO, rec='모든 학년 · 인공지능과 10단계 · 친구와 둘이',
      desc='상대 돌을 내 돌 두 개 사이에 끼우면 내 색으로 뒤집혀요. 판이 다 차거나 둘 곳이 없을 때 돌이 더 많은 쪽이 이겨요.',
      how=['돌은 상대 돌을 하나 이상 뒤집을 수 있는 자리에만 놓아요(화면에 점으로 보여 줘요). 가로·세로·대각선 모두 뒤집혀요.',
           '둘 곳이 없으면 차례가 저절로 넘어가요. 둘 다 둘 곳이 없으면 끝나고, 돌이 많은 쪽이 이겨요.',
           '🤖 인공지능과: 나는 흑(먼저), 인공지능은 백. 한 수 시간(30초 → 20초), 시간이 다 되면 그 판은 져요. 이기면 다음 단계가 열려요.',
           '👫 친구와 둘이: 한 화면에서 번갈아 두고, 한 수 시간(없음·20·30·60초)과 무르기가 있어요.'],
      ideas=['모서리(네 귀퉁이)를 차지하면 왜 좋은지 이야기해 보기 — 모서리 돌은 다시 뒤집히지 않아요.', '끝났을 때 돌 수를 세고 둘의 차이를 식으로 써 보기.']),
 dict(id='janggi', title='장기', ico='🐎', acc='#B5452F', eng='janggi_engine.js', make='makeJanggi', view='janggi_view.js', levels=JANGGI, rec='3~6학년 · 인공지능과 10단계 · 친구와 둘이',
      desc='우리 전통 놀이 장기예요. 말마다 움직이는 길이 달라요. 상대 궁(왕)을 피할 길 없이 잡게 만들면(외통수) 이겨요.',
      how=['궁·사: 궁성(× 표시 칸) 안에서 한 칸(궁성의 빗금 위로도). 차: 곧게 몇 칸이든. 포: 다른 말 하나를 꼭 넘어서 움직이고, 포끼리는 넘거나 잡을 수 없어요.',
           '마: 한 칸 곧게 + 한 칸 비스듬히(가는 길이 막히면 못 가요). 상: 한 칸 곧게 + 두 칸 비스듬히. 졸·병: 앞이나 옆으로 한 칸(뒤로는 못 가요).',
           '말을 누르면 갈 수 있는 자리가 점(잡을 수 있는 말은 빨간 동그라미)으로 보여요. 내 궁이 잡히는 수는 둘 수 없어요(장군이면 꼭 막아야 해요).',
           '상대 궁이 피할 길이 없으면(외통수) 이겨요. 200수가 되면 남은 말 점수로 정해요(차 13 · 포 7 · 마 5 · 상 3 · 사 3 · 졸 2, 나중에 두는 한에 덤 1.5).',
           '이 판은 상·마 자리를 ‘마상마상’ 한 가지로 시작하고, 빅장(두 궁이 마주 보는 것) 규칙은 쓰지 않아요.',
           '🤖 인공지능과: 나는 초(아래, 먼저), 인공지능은 한(위). 한 수 시간(60초 → 40초), 시간이 다 되면 그 판은 져요. 이기면 다음 단계가 열려요.',
           '👫 친구와 둘이: 한 화면에서 번갈아 두고, 한 수 시간(없음·60·90·120초)과 무르기가 있어요.'],
      video=dict(title='장기 말이 움직이는 길', src='media/janggi_moves.mp4', poster='media/janggi_moves.jpg',
                 cap='차·포·마·상·졸·궁(사)이 갈 수 있는 자리를 입체 판에서 하나씩 보여 줘요 (33초, 소리 있음).'),
      ideas=['처음에는 말 하나씩 움직이는 길을 익히는 놀이(1·2단계)로 시작하기.', '남은 말 점수(차 13 · 포 7 …)를 더해 보며 누가 앞서는지 계산해 보기.']),
]

# 게임마다 탁자 색 · 강조색 · 판 옆면 색
LOOK = {'omok': ('#3A2A20', '#F2B34A', '#B98A45'), 'baduk': ('#26362D', '#EBC46A', '#B98A45'), 'connect4': ('#1B2A55', '#FFD23F', '#1F47A0'),
        'othello': ('#33303B', '#7FD8A0', '#1F4A30'), 'janggi': ('#4B211C', '#FFBE7A', '#B98A45')}
MAIN = 'https://hongjihee1005.github.io/hong_teacher/break/board/'
def video(t):
    """설명 영상(장기만, 2026-12-17). 수학 사이트(html만 복사)에서는 media/가 없으니 자료실 주소로 한 번 더 찾음(포스터도)."""
    v = t.get('video')
    if not v: return ''
    return (f'<section class="tl-vid"><h2>영상으로 보기: {v["title"]}</h2>'
            f'<video controls preload="none" playsinline width="1280" height="720" poster="{v["poster"]}">'
            f'<source src="{v["src"]}" type="video/mp4"><source src="{MAIN}{v["src"]}" type="video/mp4"></video>'
            f'<script>(function(v){{var i=new Image();i.onerror=function(){{v.poster="{MAIN}{v["poster"]}"}};i.src=v.getAttribute("poster")}})(document.currentScript.previousElementSibling)</script>'
            f'<p class="tl-vidcap">{v["cap"]}</p></section>')
# 화면 글의 이모지 → 선 아이콘(엔진·화면 코드는 수학 보드게임과 함께 쓰므로 만들 때만 바꿈)
EMO = [('🤖 인공지능과<', '{i:bot}인공지능과<'), ('👫 친구와', '{i:two}친구와'), ("'🔒 '", "''"), ("'⭐ '", "''"), ('🔓 선생님: ', '{i:unlock}선생님: '), ('▶ 시작', '{i:play}시작'), ('↶ 무르기', '{i:undo}무르기'),
       ('✋ 통과(쉬기)', '{i:pass_}통과(쉬기)'), ('🏳️ 그만두기(기권)', '{i:flag}기권하기'), ('↩ 처음 화면', '{i:grid}처음 화면'), ('🔁 한 판 더', '{i:reset}한 판 더'), ('⬆ ', '{i:up}'), ('✅ ', '{i:check}'), ("'⏱️ ' + ", ''),
       ("msgEl.innerHTML = t || '';", "msgEl.innerHTML = (t || '').replace(/[\\u2194-\\u21AA\\u2600-\\u27BF\\uFE0F]|[\\uD83C-\\uD83E][\\uDC00-\\uDFFF]/g, '').trim();")]
noemo = lambda t: re.sub('[\u2600-\u27BF\uFE0F\U0001F000-\U0001FAFF] ?', '', t)
WRAP = """
(function () {
  var host = document.getElementById('tlHost'), T = document.createElement('p'); T.className = 'bd-t';
  var hero = host.innerHTML, box = document.createElement('div');
  window.TOOL(host, { bar: function (t) { T.textContent = t } });
  box.innerHTML = hero; host.insertBefore(box.firstElementChild, host.firstChild);
  var pl = host.querySelector('.bd-play'); pl.classList.add('g-' + window.TL.game); pl.insertBefore(T, pl.firstChild);
  function v() { BK.view(pl.hidden ? 'pick' : 'play') } v(); new MutationObserver(v).observe(pl, { attributes: true, attributeFilter: ['hidden'] });
})();
"""
def build(t):
    rd = kit.rd; eng = rd(HERE / t['eng']); tb, ac, ed = LOOK[t['id']]
    js = rd(HERE / t['view']) + '\n' + rd(HERE / 'play.js') if t.get('view') else rd(HERE / 'board.js')
    for a, b in EMO:
        if a in ('✋ 통과(쉬기)', '✅ ') and t.get('view'): continue
        assert a in js, f'{t["id"]}: 바꿀 글을 찾지 못함 {a}'
        js = js.replace(a, b)
    data = json.dumps({'id': t['id'], 'game': t['id'], 'levels': t['levels'], 'make': t.get('make', '')}, ensure_ascii=False).replace('</', '<\\/')
    css = rd(HERE / 'board.css') + (rd(HERE / 'play.css') if t.get('view') else '') + rd(HERE / 'board3d.css') + rd(HERE / 'table.css')
    for k, v in (('{TABLE}', tb), ('{ACC}', ac), ('{EDGE}', ed)): css = css.replace(k, v)
    cv = ROOT / '_build/break/cover' / f"board-{t['id']}.webp"
    img = f'<img alt="" src="data:image/webp;base64,{base64.b64encode(cv.read_bytes()).decode()}">' if cv.exists() else ''
    how = '<ul>' + ''.join(f'<li>{noemo(x)}</li>' for x in t['how']) + '</ul><h3>수업에서 이렇게 써 보세요</h3><ul>' + ''.join(f'<li>{x}</li>' for x in t['ideas']) + '</ul>' + video(t)
    return kit.page(OUT / f"{t['id']}.html", room='board', title=t['title'], desc=t['desc'], css=css, how=how, play=False,
                    switch=[(x['id'] + '.html', x['title'], x is t) for x in PAGES],
                    body=f'<div id="tlHost" aria-label="{t["title"]}"><div class="bd-hero"><h1>{t["title"]}</h1><p>{t["desc"]}</p>{img}</div></div>',
                    js=f'window.TL={data};\n{eng}\nwindow.ENG_SRC={json.dumps(eng, ensure_ascii=False).replace("</", "<" + chr(92) + "/")};\n{js}\n{rd(HERE / "board3d.js")}\n{WRAP}')

if __name__ == '__main__':
    bad = [p['id'] for p in PAGES if len(p['levels']) != 10]
    if bad: sys.exit('판 놀이 점검 실패: 단계 10개가 아님 ' + ', '.join(bad))
    print('판 놀이 점검 통과')
    if sys.argv[1:] == ['check']: sys.exit(0)
    n = sum(build(t) for t in PAGES)
    print(f'판 놀이 {n}쪽 다시 만듦 (모두 {len(PAGES)}쪽)')
