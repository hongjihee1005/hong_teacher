"""학교마다 다른 하늘과 먼 풍경(2026-12-27 '한번 더 보완'). home.py가 읽음. 먼 풍경은 땅 끝 선(hz) 바로 위에 놓이는 SVG 한 장(1600×360)."""
import math, random, urllib.parse
def hills(y, a, n, c, seed, H=360):
    r = random.Random(seed); p = [r.random() * 6 for _ in range(3)]; pts = []
    for i in range(0, 1601, 20):
        t = i / 1600 * 6.283; pts.append(f'{i} {y - a * (.55 * math.sin(n * t / 2 + p[0]) + .3 * math.sin(n * t * 1.3 + p[1]) + .15 * math.sin(n * t * 2.7 + p[2])):.0f}')
    return f'<path fill="{c}" d="M0 {H}L{"L".join(pts)}L1600 {H}Z"/>'
def peaks(y, a, n, c, seed):
    r = random.Random(seed); w = 1600 / n; d = f'M-60 360L-60 {y}'
    for i in range(n + 1):
        x = i * w + r.uniform(-.2, .2) * w; h = a * r.uniform(.6, 1); d += f'Q{x - w * .3:.0f} {y - h * .35:.0f} {x:.0f} {y - h:.0f}Q{x + w * .2:.0f} {y - h * .4:.0f} {x + w * .5:.0f} {y - r.uniform(0, .15) * a:.0f}'
    return f'<path fill="{c}" d="{d}L1660 360Z"/>'
def pines(y, h, n, c, seed):
    r = random.Random(seed); o = ''
    for i in range(n):
        x = (i + r.uniform(.2, .8)) * 1600 / n; k = h * r.uniform(.65, 1.1); w = k * .42; o += f'M{x:.0f} {y - k:.0f}L{x + w / 2:.0f} {y - k * .55:.0f}H{x + w * .28:.0f}L{x + w * .7:.0f} {y - k * .2:.0f}H{x + w * .4:.0f}L{x + w:.0f} {y + 30:.0f}H{x - w:.0f}L{x - w * .4:.0f} {y - k * .2:.0f}H{x - w * .7:.0f}L{x - w * .28:.0f} {y - k * .55:.0f}H{x - w / 2:.0f}Z'
    return f'<path fill="{c}" stroke="{c}" stroke-width="10" stroke-linejoin="round" d="{o}"/><path fill="{c}" d="M0 {y + 10}H1600V360H0Z"/>'
def balls(y, n, cs, seed, a=26):
    r = random.Random(seed); return ''.join(f'<circle cx="{(i + r.random()) * 1600 / n:.0f}" cy="{y + r.uniform(-10, 16):.0f}" r="{r.uniform(.7, 1.25) * a:.0f}" fill="{r.choice(cs)}"/>' for i in range(n))
def city(y, c, w1, seed):
    r = random.Random(seed); x = -20; o = ''
    while x < 1600:
        w = r.choice((46, 60, 78)); h = r.uniform(50, 190) * (.55 + .6 * abs(math.sin(x / 260))); t = r.random(); rx = 8 if t < .5 else w / 2
        o += f'<path fill="{c}" d="M{x} 360V{y - h + rx:.0f}Q{x} {y - h:.0f} {x + rx} {y - h:.0f}H{x + w - rx}Q{x + w} {y - h:.0f} {x + w} {y - h + rx:.0f}V360Z"/>'
        for j in range(int(h // 30)): o += f'<path fill="{w1}" d="M{x + 12} {y - h + 26 + j * 28:.0f}h{w - 24}v9h{24 - w}z"/>'
        x += w + r.choice((6, 14, 30))
    return o
def cloud(x, y, k, o=.95, c='#fff'): return f'<g fill="{c}" opacity="{o}" transform="translate({x} {y}) scale({k})"><path d="M20 60a24 24 0 0 1 4-47 34 34 0 0 1 62-7 26 26 0 0 1 36 18 19 19 0 0 1 0 36z"/></g>'
boat = lambda x, y, k, c: f'<g transform="translate({x} {y}) scale({k})"><path fill="{c}" d="M0-52L30-6H0z"/><path fill="#fff" d="M-4-42L-26-6H-4z"/><path fill="#7A4A2E" d="M-34 0H38L26 14H-22z"/></g>'
W = {
 'a': ('linear-gradient(#9FD8F5,#E4F5FD {z})', 'linear-gradient(#A5D47E,#86C163)', hills(230, 95, 3, '#C9E9C9', 3) + balls(262, 30, ('#B4DDB0', '#A5D5A6'), 5) + hills(285, 60, 4, '#B2DC9C', 8)),
 'b': ('linear-gradient(#A9D3EE,#FCEBCF {z})', 'linear-gradient(#C9C274,#A9B25C)', hills(215, 110, 3, '#F3D3A2', 4) + hills(255, 70, 4, '#E9B877', 9) + balls(292, 44, ('#E39A4C', '#DB7A48', '#E9B34E', '#D88D3F'), 6, 30)),
 'c': ('linear-gradient(#8FCBF0,#E9F6FC {z})', 'linear-gradient(#A8D79A,#8AC384)', city(262, '#C3DDEE', '#D9EBF6', 11) + '<path fill="#8CCBE8" d="M0 262H1600V360H0Z"/><path fill="#A9DAF0" d="M0 262H1600V276H0Z"/><path stroke="#CDEBF8" stroke-width="5" stroke-linecap="round" d="M90 304h70M420 322h90M760 300h60M1180 318h90M1430 300h70"/>' + boat(255, 296, 1.05, '#E2574C') + boat(1395, 290, .85, '#F4BE4A')),
 'd': ('linear-gradient(#8E9FEA,#C9B8F2 45%,#FAD6E4 {z})', 'linear-gradient(#B9C6EE,#9FB0E2)', '<g transform="translate(1290 88)"><circle r="78" fill="#F6C3B4"/><path fill="#F0A9A8" d="M-74-22Q0 12 76-16L78 6Q0 38-78 4Z"/><path fill="none" stroke="#FFF1DA" stroke-width="13" d="M-126 40Q-150 66-88 52Q24 26 122-32Q160-58 118-52" stroke-linecap="round"/></g><circle cx="330" cy="70" r="30" fill="#FFF4DC"/>' + peaks(270, 130, 9, '#B9AEEB', 6) + peaks(300, 90, 13, '#A6A5E6', 12) + ''.join(f'<path fill="#D9E2FB" d="M{x} 360V{330 - h}a{w} {w} 0 0 1 {2 * w} 0V360Z"/>' for x, w, h in ((120, 46, 20), (260, 30, 0), (980, 38, 8), (1180, 56, 22), (1420, 34, 4)))),
 'e': ('linear-gradient(#A8DDE0,#F2F8DC {z})', 'linear-gradient(#8FC46C,#71AE55)', '<circle cx="1220" cy="60" r="70" fill="#FFF6C4" opacity=".85"/>' + pines(250, 210, 17, '#C2E2C4', 5) + pines(290, 170, 22, '#9FD0A4', 8) + pines(330, 120, 30, '#83BE88', 13)),
 'f': ('linear-gradient(#BFD9EE,#FBE6E2 {z})', 'linear-gradient(#B3CF8C,#97BD72)', '<circle cx="1180" cy="74" r="62" fill="#FFF9EA"/>' + peaks(230, 190, 6, '#C5D3E4', 4) + peaks(270, 140, 8, '#AFC6D2', 9) + '<path fill="#fff" opacity=".45" d="M0 262Q400 236 800 262T1600 258V292Q1200 276 800 294T0 288Z"/>' + peaks(318, 90, 11, '#9DBFB2', 15) + balls(338, 26, ('#F6C3D0', '#F9D6DE', '#EDB0C0'), 7, 24)),
}
def css():
    o = ''
    for k, (sky, gr, sv) in W.items():
        u = urllib.parse.quote(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice">{sv}</svg>', safe=" =:/'(),;")
        o += f'.hm[data-s="{k}"] .hm-pic{{background:{sky.replace("{z}", "var(--hz)")}}}.hm[data-s="{k}"] .hm-sc::before{{background:{gr}}}.hm[data-s="{k}"] .hm-far{{background-image:url("data:image/svg+xml,{u}")}}\n'
        o += f'.hm-ls [data-s="{k}"] i{{background:{gr} 0 100%/100% 28% no-repeat,{sky.replace("{z}", "74%")}}}\n'
    return o
