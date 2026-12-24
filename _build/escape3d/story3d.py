"""이야기 화면과 탈출 화면. 방마다 짜임이 하나뿐(play/story.css의 '@@ 방'), 여기는 색: tb 글 바탕 · tc 글자 · na 해설 글자 · rb/rc 단추 줄 · gb/gc 계속 단추 · mb/mc/ms 탈출 간판 바탕/글자/별 · bi 맨 위 글자 · sw/swc 이름표"""
import re
from pathlib import Path
W = 'repeating-linear-gradient(0deg,rgba(40,15,0,.2) 0 2px,#0000 2px 26px),'
DK = 'tc:#fff;gb:{0};gc:{1};sw:{0};swc:{1}'
ST = {
 'submarine': 'tb:#0b2127;na:#ffd98a;' + DK.format('#e8a93a', '#1d1503'), 'space': 'tb:linear-gradient(#12305e,#0a1838);na:#7fe3ef;' + DK.format('#7fe3ef', '#05222a'), 'park-high': 'tb:#1d0f42;na:#ffb5d8;' + DK.format('#ff6fae', '#2a0520'), 'school-high': 'tb:#131a45;na:#fff3c4;' + DK.format('#fff3c4', '#1a1a30'), 'school-mid': 'tb:#0000;na:#ffe27a;' + DK.format('#ffe27a', '#231c00') + ';mb:#2b3556',
 'library': 'tc:#2f2418', 'history': 'tc:#33210f', 'school-low': 'tc:#2a2f45;bi:#1f3f35', 'castle': f'tb:#7d1d17;rb:#0000;rc:#fff;gb:#ffe9c9;gc:#4a100c;sw:#ffe9c9;swc:#4a100c;tc:#ffe9c9',
 'pirate-low': 'tb:#fff1c9;tc:#1b1530;bi:#0f2f4c;mb:#ffe27a;mc:#1b1530;ms:#b3261c', 'candy': 'tb:#ffe9ef;tc:#5a1a30;bi:#6a2238', 'dino-low': 'tb:#fffdf0;tc:#2f2a10;mb:#ffd23e;mc:#2f2a00;ms:#a5291c', 'zoo': 'tb:#fffbe9;tc:#2c2110;bi:#1f3a14;mb:#8a4f22', 'park-mid': 'tb:#271552;na:#ffd23e;' + DK.format('#ffd23e', '#1b1230') + ';mb:#ffd23e;mc:#1b1230;ms:#b3261c',
 'circus': 'tb:#2b1518;tc:#ffe9a8;rb:#fdf3dc;rc:#2b1518;sw:#ffd23e;swc:#2b1518;mb:#ffd23e;mc:#2b1518;ms:#b3261c', 'bakery': 'tb:#2f3b35;tc:#fff3da;gb:#ffd98a;gc:#4a2008;sw:#ffd98a;swc:#4a2008', 'park-low': 'tb:#fff6ea;tc:#8a1f49;bi:#6a2242;mb:#fff6ea;mc:#8a1f49;ms:#b36b00', 'aquarium': 'tb:#f3fbff;tc:#0a3f68;mb:#fff;mc:#0a3f68;ms:#b36b00', 'toy': 'tb:#fffdf4;tc:#1f3558;bi:#1f3558;mb:#c42f25',
 'detective': 'tb:#ffec8f;tc:#33230f;rb:#fffaf0', 'camp': f'tb:{W}#8a5a30;na:#ffe9b0;' + DK.format('#f0a93b', '#2b1a04'), 'dino-mid': 'tb:linear-gradient(#fff0c9,#eccb94);tc:#3a1c08;bi:#331705;mb:#fff0c9;mc:#3a1c08;ms:#a5291c', 'lab': 'tb:repeating-linear-gradient(0deg,#d3e2ec 0 1px,#0000 1px 30px),#fdfefb;tc:#1f3f6e;bi:#1f3f6e', 'farm': 'tb:#fff8e6;tc:#3d2a12',
 'station': 'tb:#14181d;tc:#ffd54a;gb:#ffd54a;gc:#14181d;sw:#ffd54a;swc:#14181d;mb:#ffd54a;mc:#14181d;ms:#7a3b00', 'airport': 'tb:#fff;tc:#134a86;bi:#132a3e', 'dino-high': 'tb:#fbfdfb;tc:#12312f',
 'pirate-high': 'tb:#ecd7a4;tc:#2c2110', 'pirate-mid': 'tb:#f3dfae;tc:#3a2002', 'greenhouse': 'tb:#fbf7ea;tc:#22402c;bi:#22402c', 'museum': 'tb:#fffefb;tc:#2a2521;bi:#2a2521'}
TOK = {'⟦G⟧': '.v3-pl .es-win .es-wtx', '⟦W⟧': '.v3-pl .es-win .es-wlines', '⟦L⟧': '.v3-pl .es-win .es-wline', '⟦O⟧': '.v3-pl .es-win .es-outro', '⟦S⟧': '.v3-pl .es-win .es-stats', '⟦I⟧': '.v3-pl .es-win .es-stats>span', '⟦K⟧': '.v3-pl .es-win .es-code', '⟦E⟧': '.v3-pl .es-win .es-when', '⟦A⟧': '.v3-pl .es-win .es-again', '⟦C⟧': '.v3-pl :is(.es-story,.es-win)', '⟦P⟧': '.v3-pl :is(.es-story .es-3d,.es-win .v3-winh)', '⟦T⟧': '.v3-pl :is(.es-sub,.es-wtx)', '⟦R⟧': '.v3-pl .es-strow', '⟦B⟧': '.v3-pl:has(.es-story,.es-win) .tl-bar', '⟦M⟧': '.v3-pl .es-win .es-wmid'}
_t = (Path(__file__).resolve().parent / 'play/story.css').read_text(encoding='utf-8').split('*/', 1)[1]
D = {k.strip(): v for k, v in (q.split('\n', 1) for q in _t.split('@@ ')[1:])}
assert set(D) == set(ST) | {'0', '*', 'm'} and len(set(D.values())) == len(D)
_w = (Path(__file__).resolve().parent / 'play/win.css').read_text(encoding='utf-8').split('*/', 1)[1]
WN = {k.strip(): v for k, v in (q.split('\n', 1) for q in _w.split('@@ ')[1:])}
assert set(WN) == set(ST) | {'0'}
def win(t):
    """⟦C⟧⟦P⟧는 탈출 화면만, %로 시작하는 규칙은 넓은 화면만"""
    t = t.replace('⟦C⟧', '.v3-pl .es-win.es-win').replace('⟦P⟧', '.v3-pl .es-win.es-win .v3-winh'); o = ''
    for m in re.finditer(r'(%?)([^{}%]+)\{((?:[^{}])*)\}', t.replace('\n', '')): o += ('@media(min-width:821px){%s{%s}}' if m[1] else '%s{%s}') % (m[2], m[3])
    return o + '\n'
def css(i):
    side = '{S}' in D[i]; big = D['*'].split('\n'); st = big.pop(-2) if not big[-1] else big.pop()
    base = '\n'.join(big) + (st.replace('{S}', '') if side or i in ('submarine', 'space', 'library', 'school-low', 'camp') else '')
    b = D['0'] + '@media(min-width:821px){' + base + D[i].replace('{S}', '') + '}\n@media(max-width:820px){' + D['m'] + '}\n'
    b += win(WN['0']) + win(WN[i])
    for k, v in TOK.items(): b = b.replace(k, v)
    assert '{S}' not in b and '⟦' not in b
    return b + 'body{' + ';'.join('--' + x for x in ST[i].split(';')) + '}\n'
