"""크게 보기 창의 틀과 자물쇠 모양. 틀 own = 그 방만의 짜임(play/card_own.css), 나머지 일곱 틀도 한 방씩만 씀. CARD3[방] = (틀, 값) — 값: db 다이얼 바탕 · dn 숫자 칸 · dc 숫자색 · dbb/dbc 위아래 단추 바탕/글자 · dr 모서리 · ds 그림자 · lb/lbg 자물쇠 테두리/바탕 · sr/kl/kb 그림 단추 모서리/테두리/바탕"""
from pathlib import Path
WD = 'repeating-linear-gradient(0deg,rgba(60,25,0,.16) 0 2px,#0000 2px 9px),'
CY = lambda a, b, c: f'linear-gradient({a},{b} 30%,{c} 50%,{b} 70%,{a})'
CARD3 = {
 'space': ('own', 'db:#0a1838;dn:#04101f;dc:#7fe3ef;dbb:#1c4aa0;dbc:#fff;dr:0;dnr:0;ds:inset 0 0 0 2px #7fe3ef;sr:0;kl:#1c4aa0;tb:#7fe3ef;tc:#05222a;tr:0;df:"Nanum Gothic Coding",monospace'),
 'camp': ('over', f'db:{WD}#a86d3a;dn:#fdf3dc;dc:#3d2412;dbc:#fff6e0;dr:10px;ds:0 4px 0 #5c3517;kl:#a86d3a;kb:#fff6e4;tb:#e0762a;tc:#2b1204;tr:0 0 50% 50%/0 0 26px 26px'),
 'park-high': ('own', 'db:#1d0f42;dc:#ffe27a;dbb:#ff6fae;dbc:#2a0520;dr:99px;dnr:99px;ds:inset 0 0 0 3px #ff8fc4,0 0 14px #ff4f9a;kl:#ff8fc4;sr:99px;tb:#1d0f42;tc:#ffb5d8;tr:0 0 99px 99px'),
 'dino-low': ('own', 'db:#fdf3d5;dc:#4a3410;dbc:#1c6b2e;dr:50%/58% 58% 42% 42%;ds:inset 0 -6px 0 #e3cf96,0 0 0 3px #1c6b2e;dg:12px;sr:50%/58% 58% 42% 42%;kl:#5fae4a;tb:#ffd23e;tc:#2f2a00;tr:0 0 60px 14px'),
 'school-mid': ('own', 'db:#10131f;dc:#ffe27a;dbc:#ffe27a;dr:8px;ds:0 0 16px rgba(255,214,90,.6);kl:#2b3556;tb:#10131f;tc:#ffe27a;tr:0 0 8px 8px'),
 'park-mid': ('own', 'db:#1b1230;dn:#ffd23e;dc:#1b1230;dbc:#ffd23e;dr:4px;dnr:0;kl:#1b1230;sr:4px;tb:repeating-linear-gradient(135deg,#ffd23e 0 14px,#1b1230 14px 28px) 0 100%/100% 8px no-repeat,#1b1230;tc:#ffd23e;tr:0'),
 'station': ('under', 'db:#14181d;dn:linear-gradient(#2b333c 49%,#0b0e11 49% 52%,#232a32 52%);dc:#ffd54a;dbc:#fff;dr:4px;dnr:3px;kl:#39424c;df:"Nanum Gothic Coding",monospace'),
 'candy': ('own', 'db:radial-gradient(circle at 32% 26%,#fff 0 7%,#0000 8%),#e5587d;dc:#fff;dbc:#fff;dr:40px;kl:#f3a3b8;sr:99px;ub:#fffaf4;up:12px 90px 38px'),
 'park-low': ('own', 'db:#fff0c4;dn:#fff;dc:#b03060;dbc:#8a5a00;dr:16px 16px 40px 40px;ds:inset 0 0 0 3px #e9b44c;kl:#e9b44c;up:12px 90px 40px;ub:#fffaf4'),
 'toy': ('own', 'db:radial-gradient(circle at 50% 50%,#f0695c 0 7px,#0000 8px) 0 0/50% 14px,#c42f25;dn:#ffd23e;dc:#1f3558;dbc:#fff;dr:6px;ds:0 5px 0 #8a1d15;kl:#1f6fd0;kb:#eaf3ff;up:24px 90px 12px'),
 'aquarium': ('own', 'db:radial-gradient(circle at 30% 22%,#fff 0 7px,#0000 8px),#8fdcf0;dc:#07395c;dbc:#07395c;dr:99px;ds:inset 0 0 0 3px #fff,0 4px 12px rgba(10,70,114,.35);kl:#5fc3de;sr:99px;uc:#fff;up:34px 90px 12px'),
 'dino-mid': ('own', f'db:{WD}#c98b4b;dn:#fff0c9;dc:#3a1c08;dbc:#3a1c08;dr:3px;ds:0 4px 0 #7d4a20;kl:#8f5227;kb:#fff6e0;uc:#331705;up:18px 90px 14px;ub:#fff0c9'),
 'submarine': ('round', f'db:{CY("#6d4c17", "#b98a3d", "#ecc877")};dc:#2a1a02;dbc:#2a1a02;dr:8px;ds:inset 0 0 0 2px #6d4c17;kl:#b98a3d;rg:#b98a3d;rs:0 0 0 6px #6d4c17,inset 0 0 0 4px #6d4c17'),
 'detective': ('own', f'db:{CY("#2b2b2e", "#6b6b70", "#c9c9cd")};dc:#111;dbc:#fff;dr:4px;dg:2px;kl:#4b3318;rg:#2b2017;rs:0 0 0 5px #c9a35c'),
 'school-high': ('own', 'db:none;dc:#2c2f7a;dbc:#3a3f92;dr:99px;dn:#e6eaff;dnr:99px;ds:inset 0 0 0 2px #3a3f92;kl:#8d96d8;sr:99px;rg:#0b1030;rs:0 0 0 2px #c9d3ff,0 0 0 14px #0b1030,0 0 0 16px #c9d3ff'),
 'pirate-low': ('own', 'db:#fff;dc:#1c4f7c;dbb:#e4573d;dbc:#2a0800;dr:99px;dnr:99px;ds:inset 0 0 0 4px #e4573d;kl:#1c5a8a;sr:99px;rg:#8e5a2e;rs:0 0 0 10px #fff7e6,0 0 0 16px #e4573d'),
 'library': ('book', 'db:#f0e4c4;dn:#fffdf5;dc:#2f2418;dbc:#a5291c;dr:2px;ds:inset 0 0 0 1.500px #8c7450;kl:#8c7450;sr:2px'),
 'lab': ('own', 'db:none;dn:#fff;dc:#1e4f8a;dbc:#1e4f8a;dr:0;dnr:0;ds:inset 0 0 0 2px #1e4f8a;kl:#1e4f8a;sr:2px 12px'),
 'school-low': ('own', 'db:none;dn:linear-gradient(#7fa7d855 0 0) 50%/1px 100% no-repeat,linear-gradient(#7fa7d855 0 0) 50%/100% 1px no-repeat,#fff;dc:#2a2f45;dbc:#d8456b;dr:0;dnr:0;ds:inset 0 0 0 2px #7fa7d8;dg:0;kl:#7fa7d8;sr:14px 10px 16px 8px'),
 'history': ('own', f'db:{CY("#6b5434", "#b39a6c", "#e2d0a4")};dc:#33210f;dbc:#33210f;dr:4px 4px 14px 14px;kl:#a5742d;kb:#fff8e2;sr:4px'),
 'castle': ('flip', f'db:{CY("#4c4644", "#8b817c", "#cfc5be")};dc:#2a1210;dbc:#fff;dr:4px 4px 30px 30px;ds:inset 0 0 0 2px #3a3230;kl:#8a6230;kb:#fdf3d8;sr:4px 4px 20px 20px;ta:center'),
 'farm': ('own', 'db:#1f6f3a;dn:#fff8e6;dc:#a8321d;dbc:#fff;dr:18px 18px 6px 6px;kl:#1f6f3a;kb:#f3fae9;sr:30px 30px 6px 6px'),
 'bakery': ('own', 'db:radial-gradient(120% 90% at 50% 0,#eebd74,#bd7a35);dc:#4a2008;dbc:#4a2008;dr:26px 26px 8px 8px;ds:inset 0 -4px 0 #94571f;kl:#cb9857;kb:#fff3da;sr:20px 20px 6px 6px;ta:center'),
 'circus': ('own', 'db:repeating-linear-gradient(90deg,#c4261f 0 13px,#fff4dc 13px 26px);dn:#2b1518;dc:#ffd23e;dbb:#2b1518;dbc:#ffd23e;dr:0;dnr:0;kl:#2b1518;sr:0;kb:#ffe9a8;ta:center'),
 'airport': ('tick', 'db:#1d5fa8;dn:#fff;dc:#1d5fa8;dbc:#fff;dr:6px;dnr:3px;kl:#1d5fa8;sr:6px'),
 'dino-high': ('own', 'db:#e4f2ee;dc:#12312f;dbb:#1a6a5b;dbc:#fff;dr:10px;kl:#1a6a5b;sr:10px'),
 'pirate-high': ('own', f'db:{WD}#8a5a30;dn:#e6cd96;dc:#2c2110;dbc:#ffeec2;dr:2px;dnr:0;kl:#8a5a30;sr:2px;kb:#fbeecb;tkb:#e6cd96;tkc:#2c2110'),
 'zoo': ('own', f'db:{WD}#8a4f22;dn:#fff6df;dc:#2c5b2f;dbc:#fff6df;dr:8px;kl:#2c6a3a;kb:#f2f9e6;sr:8px;tkb:linear-gradient(90deg,#5b3518,#8f5a2a 40%,#6a3f1c)'),
 'museum': ('frame', 'db:none;dc:#2a2521;dbc:#5b2f86;dr:0;ds:inset 0 -2px 0 #2a2521;kl:#8d8378;sr:0;fs:0 0 0 1px #8c6a30,0 0 0 9px #f6f1e6,0 0 0 11px #b18a45'),
 'greenhouse': ('own', 'db:#dfeed3;dc:#22402c;dbc:#2c5b3b;dr:0 26px;kl:#5b9a68;kb:#f4faec;sr:0 18px;fr2:240px 240px 8px 8px/200px 200px 8px 8px;fs:0 0 0 7px #2c5b3b'),
 'pirate-mid': ('own', f'db:{CY("#6b4a14", "#c79a3a", "#f3d98c")};dc:#3a2002;dbc:#3a2002;dr:50% 50% 8px 8px/20px 20px 8px 8px;kl:#8e4a1c;kb:#fff6d8;sr:10px 4px 12px 6px;fr2:14px 4px 20px 6px;fs:0 0 0 6px #c9a05a')}
def css(i):
    m, v = CARD3[i]; b = (Path(__file__).resolve().parent / 'play/card.css').read_text(encoding='utf-8')
    for k in ('over', 'under', 'round', 'book', 'flip', 'tick', 'frame'):
        b = b.replace('%' + k, f'.v3-pl .es-card:has(>.es-cbody):not(.es-zoom,.es-wide)' if k == m else '.v3-no-' + k)
    b = '\n'.join(l for l in b.split('\n') if not (l.startswith('.v3-no-')))   # 다른 틀 규칙은 뺌
    v += ';df:var(--display)' if i in ('library', 'castle', 'museum', 'history', 'submarine', 'airport') else ''
    if m == 'own':
        t = (Path(__file__).resolve().parent / 'play/card_own.css').read_text(encoding='utf-8').split('*/', 1)[1]; D = dict((k.strip(), v) for k, v in (q.split('\n', 1) for q in t.split('@@ ')[1:]))
        row = '& .es-lock{display:grid;grid-template-columns:minmax(0,auto) auto auto;justify-content:center;align-items:center;gap:5px 36px}& .es-lock>*{grid-column:1/-1}& .es-lq{grid-column:1;grid-row:1/4;text-align:left}& :is(.es-dials,.es-slots){grid-column:2;grid-row:1}& :is(.es-dhelp,.es-keys){grid-column:2;grid-row:2;margin:0;max-width:430px}& .es-lock>.tl-row{grid-column:3;grid-row:1}& .es-lrow{grid-column:3;grid-row:2;flex-direction:column}& .es-msg{grid-column:2/4;grid-row:3}'
        b += '@media(min-width:821px){' + (D['*'] + D[i]).replace('{ROW}', row).replace('&', '.v3-pl .es-card:has(>.es-cbody):not(.es-zoom,.es-wide)') + '}\n'
    return b + 'body{' + ';'.join('--' + x for x in v.split(';')) + '}\n' + ('.v3-pl .es-card .es-bigw::after{content:"";position:absolute;right:-2%;bottom:-3%;width:34%;height:34px;border-radius:0 20px 20px 0;background:linear-gradient(#6b4a2a,#3a2412);transform:rotate(46deg);transform-origin:20% 50%;z-index:-1}@media(max-width:820px){.v3-pl .es-card .es-bigw::after{content:none}}\n' if 0 else '')
_u = [v[0] for v in CARD3.values() if v[0] != 'own']; assert len(_u) == len(set(_u)), '같은 틀을 두 방이 쓰면 안 됨'
def lock(i):
    """자물쇠 모양(play/lock.css) — 방마다 하나뿐"""
    import re
    t = (Path(__file__).resolve().parent / 'play/lock.css').read_text(encoding='utf-8').split('*/', 1)[1]; L = {k.strip(): v for k, v in (q.split('\n', 1) for q in t.split('@@ ')[1:])}
    assert set(L) == set(CARD3) | {'*'}, set(L) ^ set(CARD3)
    A = '.v3-pl .es-card .es-lock '; K = {'D': A + '.lk', 'S': A + '.es-slots', 'Y': A + '.es-keys'}
    def one(m):
        sel, body = m[1].strip(), m[2]
        if sel.startswith('@'): return m[0]
        o = []
        for x in re.split(r',(?![^()\[]*[)\]])', sel):
            x = x.strip(); h = re.match(r'[DSY](?![a-z])', x)
            o.append(K[h[0]] + x[1:] if h else A + x)
        return ','.join(o) + '{' + body + '}'
    def conv(c): return re.sub(r'([^{}]+)\{([^{}]*)\}', one, c)
    b = L['*']; j = b.index('@media'); md = b[j:].strip(); h, inner = md.split('{', 1); w = {'D ': 0}
    return conv(b[:j]) + conv(L[i]) + h + '{' + conv(inner.rsplit('}', 1)[0]) + '}\n' + '.lk-tch .es-card .es-lock .es-lrow{display:flex!important}.pl-teach{display:none!important}.v3-pl .pl-pop .pl-teach{display:flex!important}.v3-pl .pl-set.on .pl-pop{grid-template-columns:1fr 1fr;padding:12px;gap:7px}.v3-pl .pl-pop #plSnd,.v3-pl .pl-pop .es-snds{display:contents}.v3-pl .pl-pop .v3-vol{grid-column:1/-1;order:-1}.v3-pl .pl-pop :is(.tl-btn,.pl-home){font-size:14.5px;padding:5px 9px;white-space:nowrap;min-width:0}.v3-pl .pl-pop .es-sndb svg{display:none}.v3-pl .pl-set .pl-pop #tlFull{background:none!important;color:inherit!important;border-color:color-mix(in srgb,#2a2230 45%,#0000)!important;box-shadow:none!important}\n'
