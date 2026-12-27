"""새 그림(음악·감상실·세계시민·사고전략·타자·말 그림)을 옅은 바탕에 얹어 480×300 표지로 만듦 : python3 -B art_covers.py"""
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; R = H.parents[2]; PA = '#EAE3FA #FCE4DA #DDEFE4 #DCEBF8 #FBF0CF #F9E0E8'.split(); n = 0
def mk(f, name, bg=None):
    global n
    a = Image.open(f).convert('RGBA'); a = a.crop(a.getchannel('A').point(lambda v: 255 * (v > 90)).getbbox()); a.thumbnail((430, 268), Image.LANCZOS)
    c = Image.new('RGB', (480, 300), bg or PA[n % 6]); n += 1; c.paste(a, ((480 - a.width) // 2, (300 - a.height) // 2), a); c.save(H / 'cover' / (name + '.webp'), quality=84, method=6)
for d, p in (('common/music', ''), ('common/listen', ''), ('project/global', 'global-')):
    for f in sorted((R / d).glob('[tw][0-9][0-9]-*.html')): mk(R / d / 'img' / (f.stem[:3] + '.webp'), 'global-' + f.stem[:3] if p else f.stem)
for f in sorted((R / 'thinking/routines').glob('r-*.html')): mk(R / 'thinking/img' / (f.stem[2:] + '.webp'), f.stem)
for x, y in dict(ko='kc', en='ec', game='game').items(): mk(R / f'common/typing/img/{y}.webp', 'typing-' + x)
for x, y, b in (('proverb', 'p001', '#FFE0B8'), ('idiom', 'i003', '#D9EDCF'), ('saja', 's001', '#FFE0B8')): mk(R / f'common/words/img/{y}.webp', 'words-' + x, b)
