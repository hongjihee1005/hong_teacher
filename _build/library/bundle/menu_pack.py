"""python3 -B menu_pack.py <menu_covers.js로 찍은 폴더> : 480×300 webp로 바꿔 cover/에 넣고, 수학자 이야기와 그림 수학 사전은 그 방의 입체 그림으로 표지를 만듦"""
import sys, pathlib
from PIL import Image, ImageDraw, ImageFilter
H = pathlib.Path(__file__).resolve().parent; P = H.parents[2] / 'project'; save = lambda im, n: im.convert('RGB').resize((480, 300), Image.LANCZOS).save(H / f'cover/{n}.webp', quality=84, method=6)
for f in sorted(pathlib.Path(sys.argv[1]).glob('*.png')): save(Image.open(f), f.stem)
SKY = ['#CFE3EC', '#DCE6D2', '#F1E2C6', '#D5E1EE', '#E9DDD2']   # 바탕은 옅은 하늘과 땅
for k, f in enumerate(sorted((P / 'mathpeople/img').glob('t-*.webp'))):
    m = Image.open(f).convert('RGBA'); r = min(780 / m.width, 520 / m.height); m = m.resize((round(m.width * r), round(m.height * r)), Image.LANCZOS)
    im = Image.new('RGBA', (960, 600), SKY[k % 5]); d = ImageDraw.Draw(im); d.rectangle((0, 470, 960, 600), fill=['#B9CBA6', '#C9BFA0', '#DEC596', '#A9C2A4', '#CDB99A'][k % 5])
    x, y = (960 - m.width) // 2, 566 - m.height; sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse((x + 20, 530, x + m.width - 10, 588), fill=(60, 45, 25, 90))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14))); im.alpha_composite(m, (x, y)); save(im, 'people-' + f.stem[2:])
for n, a in (('book', 'camp'), ('quiz', 'pizza')): save(Image.open(P / f'mathdict/img/{a}.webp').crop((330, 0, 1590, 788)), 'mathdict-' + n)
# 바둑은 판 위의 정원, 체스는 나무 말(두 방의 그림을 그대로)
def on(im, m, w, h, cx, by):
    m = m.crop(m.getbbox()); r = min(w / m.width, h / m.height); m = m.resize((round(m.width * r), round(m.height * r)), Image.LANCZOS); im.alpha_composite(m, (cx - m.width // 2, by - m.height)); return m
for i, c in enumerate(['#DCEBC4', '#CFE6CF', '#F3E2B8', '#F1D9CC', '#CFE3EA', '#D8DCEF']):
    im = Image.new('RGBA', (960, 600), c); on(im, Image.open(H.parents[2] / f'special/baduk/img/g{i + 1}.webp').convert('RGBA'), 780, 500, 480, 550); save(im, f'baduk-m{i + 1}')
im = Image.new('RGBA', (960, 600), '#DCEBC4'); on(im, Image.open(H.parents[2] / 'special/baduk/img/league.webp').convert('RGBA'), 780, 520, 480, 560); save(im, 'baduk-league')
import re, io, json, base64
IMG = json.loads(re.search(r'IMG = (\{.*?\})', (H.parents[1] / 'chess/pieces.js').read_text('utf-8'), re.S)[1]); pc = lambda k: Image.open(io.BytesIO(base64.b64decode(IMG[k]))).convert('RGBA')
for i, k in enumerate('PNBRQK'):
    im = Image.new('RGBA', (960, 600), ['#DCE9CB', '#CFE4DA', '#F5E1BC', '#F2D3C6', '#E3D6EC', '#CFDCF0'][i]); on(im, pc(k), 520, 500, 480, 555); save(im, f'chess-m{i + 1}')
    im = Image.new('RGBA', (960, 600)); d = ImageDraw.Draw(im)
    for y in range(3):
        for x in range(5): d.rectangle((x * 200 - 20, y * 200, x * 200 + 180, y * 200 + 200), fill='#6A994E' if (x + y) % 2 else '#EEEED2')
    L = [k for k in IMG if k not in 'PNBRQK']; b = L['PNBRQK'.index('PNBRQK'[(i + 2) % 6])]
    on(im, pc(k), 180, 180, 480, 392); on(im, pc(b), 170, 170, 680, 190); on(im, pc('P'), 160, 160, 280, 588); save(im, f'chessclass-m{i + 1}')
# 생활 속 수학 : 메뉴의 입체 가게들
for i, c, g in (('shop', '#CFE6EE', '#DCCBA8'), ('change', '#F3E4C4', '#D8C09A'), ('recipe', '#DCE8D2', '#C9BE98'), ('time', '#E9D6D2', '#CBB5A0'), ('allow', '#CBD5E8', '#B3B0C4')):
    im = Image.new('RGBA', (960, 600), c); ImageDraw.Draw(im).rectangle((0, 480, 960, 600), fill=g); on(im, Image.open(P / f'lifemath/img/h-{i}.webp').convert('RGBA'), 820, 520, 480, 568); save(im, f'lifemath-{i}')
im = Image.new('RGBA', (960, 600), '#F8D9B0'); ImageDraw.Draw(im).rectangle((0, 430, 960, 600), fill='#C7B393')   # 하루 이어서 : 가게에서 영화관까지
for i, x in (('shop', 175), ('recipe', 480), ('time', 785)): on(im, Image.open(P / f'lifemath/img/h-{i}.webp').convert('RGBA'), 296, 330, x, 505)
save(im, 'lifemath-day')
