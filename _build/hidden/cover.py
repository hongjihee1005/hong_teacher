#!/usr/bin/env python3
"""숨은 그림 찾기 메뉴 그림: _build/break/cover/room-hidden.webp(720×450)와 hidden-g1~g6.webp(800×400, 카드에 꽉 차게 2:1). break/hidden/art 의 그림으로 만듦"""
import json, pathlib
from PIL import Image, ImageDraw, ImageFilter
HERE = pathlib.Path(__file__).resolve().parent; ART = HERE.parents[1] / 'break/hidden/art'; OUT = HERE.parent / 'break/cover'; BG = (191, 224, 232)
D = json.loads((HERE / 'data.json').read_text(encoding='utf-8')); K = 2
def op(n): return Image.open(ART / f'{n}.webp').convert('RGB')
def rnd(im, r):
    m = Image.new('L', (im.width * 2, im.height * 2), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, m.width - 1, m.height - 1], r * 2, fill=255); im = im.convert('RGBA'); im.putalpha(m.resize(im.size, 1)); return im
def put(S, im, cx, cy, a):
    im = im.rotate(a, 3, expand=True); x, y = int(cx - im.width / 2), int(cy - im.height / 2); z = Image.new('L', S.size, 0); z.paste(im.getchannel('A').point(lambda v: int(v * .42)), (x, y + 16)); S.paste((20, 62, 76), (0, 0), z.filter(ImageFilter.GaussianBlur(14))); S.paste(im, (x, y), im)
def thing(n, s):
    i = D['things'].index(n); t = D['tile']; c = op('things').crop((i % D['cols'] * t, i // D['cols'] * t, i % D['cols'] * t + t, i // D['cols'] * t + t)).resize((s - 40, s - 40), 3); b = Image.new('RGB', (s, s), 'white'); b.paste(c, (20, 20)); return rnd(b, 34)
def room():
    S = Image.new('RGB', (720 * K, 450 * K), BG); P = op('farm_lo').resize((940, 702), 3); f = Image.new('RGB', (980, 742), 'white'); f.paste(P, (20, 20)); put(S, rnd(f, 8), 560, 450, 4)
    o = next(x for x in next(s for s in D['scenes'] if s['k'] == 'farm')['lo'] if x[0] == '달팽이'); R = 74; z = op('farm_lo').crop((int(o[1] - R), int(o[2] - R), int(o[1] + R), int(o[2] + R))).resize((400, 400), 3)
    L = Image.new('RGBA', (460, 460)); d = ImageDraw.Draw(L); d.ellipse([0, 0, 459, 459], fill=(214, 72, 40, 255)); d.ellipse([20, 20, 439, 439], fill='white'); z = rnd(z, 200); L.paste(z, (30, 30), z)
    h = Image.new('RGBA', (250, 60)); ImageDraw.Draw(h).rounded_rectangle([0, 0, 249, 59], 30, fill=(214, 72, 40, 255)); put(S, h, 700 + 205, 660 + 190, -43); put(S, L, 700, 640, 0)
    for n, x, y, a in (('달팽이', 1200, 190, -7), ('무당벌레', 1290, 460, 6), ('오리', 1180, 720, -5)): put(S, thing(n, 236), x, y, a)
    S.resize((720, 450), 1).save(OUT / 'room-hidden.webp', quality=84, method=6)
if __name__ == '__main__':
    room()
    for g, (n, y) in enumerate((('spring_lo', 270), ('beach_lo', 310), ('living_lo', 185), ('field_hi', 250), ('snow_hi', 230), ('farm_hi', 270)), 1): op(n).crop((3, y, 1453, y + 725)).resize((800, 400), 1).save(OUT / f'hidden-g{g}.webp', quality=80, method=6)
