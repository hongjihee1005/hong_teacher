#!/usr/bin/env python3
"""수학 활동지(hwpx) 정리 도구 (2026-12-13 선생님 요청)

  ① 3학년 활동지 차시마다 있던 '인쇄 확인' 자 그림을 뺍니다.
  ② 제목 칸 '3-1 수학 5. 길이와 시간(교과서 차시)' → 두 줄 '3-1 수학' / '5. 길이와 시간' (괄호 부분은 뺌)
  ③ 낱말 상자: 양쪽 맞춤 때문에 낱말 사이가 옆으로 늘어지던 것 → 왼쪽 맞춤, 낱말 안에서는 줄이 갈리지 않게(묶음 빈칸)
  ④ 쪽 나누기: 한 차시가 한 쪽에 들어가면 한 쪽, 아니면 두 쪽.
     쪽은 단계(① ② …) 사이에서만 나누고, 표는 쪽 중간에서 나뉘지 않게 함.
  ⑤ 차시마다 머리 표의 '기본형·도전형' 칸에 선생님 로고(5.3 mm)를 넣음(2026-12-25)
     (이 환경에는 한글 프로그램이 없어 표·그림·글줄 높이를 계산해 나눕니다 — 어림값)

쓰는 법
  python3 _build/sheets_fix/sheetfix.py            # 모든 학년 수학 활동지
  python3 _build/sheets_fix/sheetfix.py 파일.hwpx …
  python3 _build/sheets_fix/sheetfix.py report     # 고치지 않고 차시별 쪽 수만
여러 번 실행해도 안전합니다(이미 고친 파일은 그대로).
4~6학년 활동지 만드는 hwpxgen.py의 save()도 저장한 뒤 이 도구를 부릅니다.
"""
import glob
import hashlib
import io
import math
import os
import re
import sys
import zipfile

RULER_MD5 = 'a592e72f'          # 3학년 활동지 '인쇄 확인' 자 그림
HU_MM = 25.4 / 7200             # HWPUNIT → mm
PAGE_MM = 273.0                 # A4 297 − 위아래 여백 12 mm씩
FIT_MM = 258.0                  # 한 쪽에 넣을 때 쓰는 안전한 높이(어림값이라 여유를 둠)
TEXT_MM = 180.0
CIRC = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫★☆'
NBSP = ' '


# ---------------------------------------------------------------- XML 조각 나누기
def top_paras(sec):
    """hs:sec 바로 아래 문단들의 (시작, 끝) 목록. 표 안의 문단은 건너뜀."""
    out, depth, start = [], 0, None
    for m in re.finditer(r'<hp:p[ >]|</hp:p>', sec):
        if m.group(0) == '</hp:p>':
            depth -= 1
            if depth == 0:
                out.append((start, m.end()))
        else:
            if depth == 0:
                start = m.start()
            depth += 1
    return out


def texts(x):
    return re.findall(r'<hp:t>([^<]*)</hp:t>', x)


# ---------------------------------------------------------------- 높이 어림
class Est:
    def __init__(self, header):
        self.ch = {int(a): int(b) / 100 for a, b in re.findall(r'<hh:charPr id="(\d+)" height="(\d+)"', header)}
        self.pp = {}
        for m in re.finditer(r'<hh:paraPr id="(\d+)".*?</hh:paraPr>', header, re.S):
            b = m.group(0)
            ls = re.search(r'<hh:lineSpacing type="\w+" value="(\d+)"', b)
            mg = dict(re.findall(r'<hc:(prev|next) value="(-?\d+)"', b))
            self.pp[int(m.group(1))] = (int(ls.group(1)) / 100 if ls else 1.6,
                                        (int(mg.get('prev', 0)) + int(mg.get('next', 0))) * HU_MM / 2)

    @staticmethod
    def em(t):
        return sum(1.0 if ord(c) > 0x2E80 else 0.56 for c in t)

    def para_h(self, p, width):
        """표·그림이 없는 문단 하나의 높이(mm)"""
        pp = int(re.search(r'paraPrIDRef="(\d+)"', p).group(1))
        ls, mg = self.pp.get(pp, (1.6, 0))
        runs = re.findall(r'<hp:run charPrIDRef="(\d+)">(.*?)</hp:run>', p, re.S)
        pt = max([self.ch.get(int(c), 10) for c, _ in runs] or [10])
        t = ''.join(texts(p))
        n = max(1, math.ceil(self.em(t) * pt * 0.3528 * 1.03 / max(20, width))) if t else 1
        return n * pt * 0.3528 * ls + mg

    def tbl_h(self, tbl):
        total = 0.0
        for tr in re.findall(r'<hp:tr>(.*?)</hp:tr>', tbl, re.S):
            row = 0.0
            for tc in re.findall(r'<hp:tc .*?</hp:tc>', tr, re.S):
                sz = re.search(r'<hp:cellSz width="(\d+)" height="(\d+)"/>', tc)
                w, h = (int(sz.group(1)), int(sz.group(2))) if sz else (51024, 2000)
                cm = re.search(r'<hp:cellMargin left="(\d+)" right="(\d+)" top="(\d+)" bottom="(\d+)"/>', tc)
                ml, mr, mt, mb = [int(x) for x in cm.groups()] if cm else (510, 510, 141, 141)
                inner = (w - ml - mr) * HU_MM
                need = (mt + mb) * HU_MM
                sub = re.search(r'<hp:subList[^>]*>(.*)</hp:subList>', tc, re.S)
                if sub:
                    for a, b in top_paras(sub.group(1)):
                        q = sub.group(1)[a:b]
                        if '<hp:tbl ' in q:
                            need += self.tbl_h(q)
                        else:
                            need += self.para_h(q, inner)
                rs = re.search(r'rowSpan="(\d+)"', tc)
                if rs and int(rs.group(1)) > 1:
                    need = 0
                row = max(row, h * HU_MM, need)
            total += row
        return total + 1.0

    def top_h(self, p):
        if '<hp:tbl ' in p:
            i = p.find('<hp:tbl ')
            j = p.rfind('</hp:tbl>')
            return self.tbl_h(p[i:j]) + 1.2
        m = re.search(r'<hp:pic .*?<hp:sz width="\d+" widthRelTo="\w+" height="(\d+)"', p, re.S)
        if m:
            return int(m.group(1)) * HU_MM + 1.5
        return self.para_h(p, TEXT_MM)


# ---------------------------------------------------------------- 고치기
def _new_pp_left(header):
    """양쪽 맞춤인 기본 문단 모양(0)을 본떠 왼쪽 맞춤 문단 모양을 하나 더함. (header, id)"""
    m = re.search(r'<hh:paraPr id="0".*?</hh:paraPr>', header, re.S)
    mark = 'hj-left'
    ids = [int(x) for x in re.findall(r'<hh:paraPr id="(\d+)"', header)]
    # 이미 더했으면 그대로(맨 끝 문단 모양이 0번과 같고 왼쪽 맞춤이면)
    last = re.findall(r'<hh:paraPr id="(\d+)".*?</hh:paraPr>', header, re.S)
    for mm in re.finditer(r'<hh:paraPr id="(\d+)".*?</hh:paraPr>', header, re.S):
        b = mm.group(0)
        if int(mm.group(1)) > 19 and 'horizontal="LEFT"' in b and \
                re.sub(r'id="\d+"', '', b).replace('horizontal="LEFT"', '') == re.sub(r'id="\d+"', '', m.group(0)).replace('horizontal="JUSTIFY"', ''):
            return header, int(mm.group(1))
    nid = max(ids) + 1
    blk = re.sub(r'id="0"', 'id="%d"' % nid, m.group(0), count=1).replace('horizontal="JUSTIFY"', 'horizontal="LEFT"')
    end = header.find('</hh:paraProperties>')
    header = header[:end] + blk + header[end:]
    header = re.sub(r'<hh:paraProperties itemCnt="(\d+)"', lambda x: '<hh:paraProperties itemCnt="%d"' % (int(x.group(1)) + 1), header)
    return header, nid


_pid = [0]


def _fresh_id(sec):
    _pid[0] = (_pid[0] or 1700000000) + 7
    while ('id="%d"' % _pid[0]) in sec:
        _pid[0] += 1
    return _pid[0]


def fix_title(sec):
    """제목 칸: '3-1 수학 5. 길이와 시간(교과서 차시)' → 두 문단"""
    n = 0

    def rep(m):
        nonlocal n
        p = m.group(0)
        t = texts(p)[0]
        mm = re.match(r'^(\d-\d 수학)\s+(.+?)\s*(\([^()]*\))?$', t)
        if not mm:
            return p
        n += 1
        a, b = mm.group(1), mm.group(2)
        p1 = p.replace('<hp:t>%s</hp:t>' % t, '<hp:t>%s</hp:t>' % a)
        p2 = re.sub(r'<hp:p id="\d+"', '<hp:p id="%d"' % _fresh_id(sec), p, count=1).replace('<hp:t>%s</hp:t>' % t, '<hp:t>%s</hp:t>' % b)
        p2 = re.sub(r'<hp:linesegarray>.*?</hp:linesegarray>', '', p2, flags=re.S)
        p1 = re.sub(r'<hp:linesegarray>.*?</hp:linesegarray>', '', p1, flags=re.S)
        return p1 + p2
    sec = re.sub(r'<hp:p id="\d+"[^>]*>(?:(?!</hp:p>|<hp:p ).)*?<hp:t>\d-\d 수학[^<]*</hp:t>(?:(?!</hp:p>|<hp:p ).)*?</hp:p>', rep, sec, flags=re.S)
    return sec, n


def fix_wordbox(sec, left_id):
    n = 0

    def rep(m):
        nonlocal n
        p = m.group(0)
        t = texts(p)[0]
        body = t.split(':', 1)[1]
        items = [x.strip().replace(' ', NBSP) for x in re.split(r'\s+·\s+', body.strip()) if x.strip()]
        new = '낱말 상자:  ' + '  ·  '.join(items)
        if new == t and 'paraPrIDRef="%d"' % left_id in p:
            return p
        n += 1
        p = p.replace('<hp:t>%s</hp:t>' % t, '<hp:t>%s</hp:t>' % new)
        p = re.sub(r'paraPrIDRef="\d+"', 'paraPrIDRef="%d"' % left_id, p, count=1)
        return re.sub(r'<hp:linesegarray>.*?</hp:linesegarray>', '', p, flags=re.S)
    sec = re.sub(r'<hp:p id="\d+"[^>]*>(?:(?!</hp:p>|<hp:p ).)*?<hp:t>낱말 상자:[^<]*</hp:t>(?:(?!</hp:p>|<hp:p ).)*?</hp:p>', rep, sec, flags=re.S)
    return sec, n


def remove_ruler(sec, ruler_ids):
    if not ruler_ids:
        return sec, 0
    out, last, n = [], 0, 0
    for a, b in top_paras(sec):
        p = sec[a:b]
        ref = re.findall(r'binaryItemIDRef="(BIN\d+)"', p)
        if ref and set(ref) <= ruler_ids and '<hp:tbl ' not in p and not ''.join(texts(p)).strip() and '<hp:secPr' not in p:
            out.append(sec[last:a])
            last = b
            n += 1
    out.append(sec[last:])
    return ''.join(out), n


def is_lesson_head(p):
    return '<hp:tbl ' in p and re.search(r'<hp:t>\d+(?:\s*[~∼·,-]\s*\d+)*차시</hp:t>', p) is not None


def is_step(p):
    if '<hp:tbl ' in p:
        return False
    t = ''.join(texts(p)).strip()
    return bool(t) and t[0] in CIRC


def paginate(sec, est, report=None):
    """차시마다 한 쪽(넘으면 두 쪽) — 단계 사이에서만 나눔"""
    paras = top_paras(sec)
    items = []                    # [a, b, kind, h]
    for a, b in paras:
        p = sec[a:b]
        kind = 'head' if is_lesson_head(p) else ('step' if is_step(p) else
                ('ans' if '【교사용】' in ''.join(texts(p)) else 'x'))
        items.append([a, b, kind, est.top_h(p)])
    # 차시 묶기
    lessons, cur = [], None
    for i, it in enumerate(items):
        if it[2] in ('head', 'ans'):
            cur = [i]
            lessons.append(cur)
        elif cur is not None:
            cur.append(i)
    breaks = set()                # 쪽 나눔을 줄 문단 번호
    drop = set()                  # 지울 빈 쪽 나눔 줄
    pages = []
    for L in lessons:
        first = L[0]
        if lessons.index(L) > 0:
            breaks.add(first)
        if items[first][2] == 'ans':
            continue
        # 지난번 쪽 나눔 줄(글 없는 빈 문단)은 지움
        body = []
        for i in L[1:]:
            p = sec[items[i][0]:items[i][1]]
            if 'pageBreak="1"' in p and not ''.join(texts(p)).strip() and '<hp:tbl ' not in p and '<hp:pic ' not in p:
                drop.add(i)
            else:
                body.append(i)
        hs = {i: items[i][3] for i in [first] + body}
        total = sum(hs.values())
        if total <= FIT_MM:
            pages.append((1, round(total)))
            continue
        cand = [i for i in body if items[i][2] == 'step']
        best = None
        for c in cand:
            h1 = sum(hs[i] for i in [first] + body if i < c)
            h2 = sum(hs[i] for i in body if i >= c)
            if h1 <= FIT_MM and h2 <= FIT_MM:
                if best is None or h1 > best[1]:
                    best = (c, h1, h2)
        if best:
            breaks.add(best[0])
            pages.append((2, round(best[1]), round(best[2])))
            continue
        # 단계 사이로 안 되면 문항 사이(표·문항 하나는 자르지 않고, 단계 제목은 다음 문항과 함께)
        for c in body:
            prev = body[body.index(c) - 1] if body.index(c) > 0 else first
            if items[prev][2] == 'step' or c == body[0]:
                continue
            h1 = sum(hs[i] for i in [first] + body if i < c)
            h2 = sum(hs[i] for i in body if i >= c)
            if h1 <= FIT_MM and h2 <= FIT_MM:
                if best is None or h1 > best[1]:
                    best = (c, h1, h2)
        if best:
            breaks.add(best[0])
            pages.append((2, round(best[1]), round(best[2])))
            continue
        # 두 쪽에 다 들어가지 않으면 단계 사이에서 차례로 나눔
        used, cnt, seq = hs[first], 1, []
        for i in body:
            if items[i][2] == 'step' and used + sum(hs[j] for j in body if j >= i and (j == i or items[j][2] != 'step')) > FIT_MM and used > 40:
                pass
            if items[i][2] == 'step':
                seg = hs[i]
                k = body.index(i) + 1
                while k < len(body) and items[body[k]][2] != 'step':
                    seg += hs[body[k]]
                    k += 1
                if used + seg > FIT_MM and used > 40:
                    breaks.add(i)
                    seq.append(round(used))
                    used, cnt = 0, cnt + 1
            used += hs[i]
        seq.append(round(used))
        pages.append((cnt,) + tuple(seq))
    if report is not None:
        report.extend(pages)
    # 다시 쓰기
    out, last = [], 0
    for idx, (a, b, kind, h) in enumerate(items):
        out.append(sec[last:a])
        p = sec[a:b]
        if idx in drop:
            last = b
            continue
        head = re.match(r'<hp:p [^>]*>', p).group(0)
        want = '1' if idx in breaks else '0'
        if '<hp:secPr' in p:
            want = '0'
        nh = re.sub(r'pageBreak="\d"', 'pageBreak="%s"' % want, head)
        out.append(nh + p[len(head):])
        last = b
    out.append(sec[last:])
    sec = ''.join(out)
    # 표는 쪽 중간에서 나누지 않음
    sec = re.sub(r'(<hp:tbl [^>]*?)pageBreak="(CELL|TABLE)"', r'\1pageBreak="NONE"', sec)
    return sec


# ---------------------------------------------------------------- 선생님 로고(2026-12-25)
LOGO_ID = 'BIN9001'
LOGO_PNG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'logo', 'logo110.png')
LOGO_HU = 1500                  # 5.3 mm — 차시마다 머리 표의 '기본형·도전형' 칸 안(칸 높이 12.7 mm)이라 쪽이 밀리지 않음


def _logo_pic(pid):
    w = LOGO_HU
    return ('<hp:pic textWrap="SQUARE" textFlow="BOTH_SIDES" reverse="0" id="%d" zOrder="0" numberingType="PICTURE" lock="0" dropcapstyle="None" href="" groupLevel="0" instid="%d">'
            '<hp:offset x="0" y="0"/><hp:orgSz width="{w}" height="{w}"/><hp:curSz width="{w}" height="{w}"/><hp:flip horizontal="0" vertical="0"/>'
            '<hp:rotationInfo angle="0" centerX="{c}" centerY="{c}" rotateimage="1"/><hp:renderingInfo>'
            '<hc:transMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/><hc:scaMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/><hc:rotMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/></hp:renderingInfo>'
            '<hp:imgRect><hc:pt0 x="0" y="0"/><hc:pt1 x="{w}" y="0"/><hc:pt2 x="{w}" y="{w}"/><hc:pt3 x="0" y="{w}"/></hp:imgRect><hp:imgClip left="0" right="{w}" top="0" bottom="{w}"/>'
            '<hp:inMargin left="0" right="0" top="0" bottom="0"/><hp:imgDim dimwidth="{w}" dimheight="{w}"/><hc:img binaryItemIDRef="%s" bright="0" contrast="0" effect="REAL_PIC" alpha="0"/><hp:effects/>'
            '<hp:sz width="{w}" widthRelTo="ABSOLUTE" height="{w}" heightRelTo="ABSOLUTE" protect="0"/>'
            '<hp:pos treatAsChar="1" affectLSpacing="0" flowWithText="1" allowOverlap="0" holdAnchorAndSO="0" vertRelTo="PARA" horzRelTo="COLUMN" vertAlign="TOP" horzAlign="LEFT" vertOffset="0" horzOffset="0"/>'
            '<hp:outMargin left="0" right="0" top="0" bottom="0"/><hp:shapeComment/></hp:pic>').replace('{w}', str(w)).replace('{c}', str(w // 2)) % (pid, pid, LOGO_ID)


def add_logo(sec):
    """차시마다 머리 표(2줄 4칸, '이름 (' 칸이 있는 표)의 첫 줄 넷째 칸 글자 앞에 로고 하나."""
    out, pos, n = [], 0, 0
    for m in re.finditer(r'<hp:tbl [^>]*rowCnt="2" colCnt="4".*?</hp:tbl>', sec, re.S):
        t = m.group(0)
        if '이름 (' not in t or LOGO_ID in t:
            continue
        k = t.find('<hp:cellAddr colAddr="3" rowAddr="0"/>')
        a = t.rfind('<hp:run ', 0, k)
        r = re.match(r'<hp:run charPrIDRef="\d+">(?=<hp:t>)', t[a:]) if k > 0 and a > 0 else None
        if not r:
            continue
        b = a + r.end()
        x = re.match(r'<hp:t>', t[b:])
        out += [sec[pos:m.start()], t[:b], _logo_pic(_fresh_id(sec)), '<hp:t> ', t[b + x.end():]]
        pos = m.end(); n += 1
    return ''.join(out) + sec[pos:], n


def fix_file(path, report=False):
    z = zipfile.ZipFile(path)
    names = z.namelist()
    data = {n: z.read(n) for n in names}
    infos = {n: z.getinfo(n) for n in names}
    z.close()
    sec = data['Contents/section0.xml'].decode('utf-8')
    header = data['Contents/header.xml'].decode('utf-8')
    hpf = data['Contents/content.hpf'].decode('utf-8')
    ruler_ids = {n.split('/')[1].split('.')[0] for n in names
                 if n.startswith('BinData/') and hashlib.md5(data[n]).hexdigest().startswith(RULER_MD5)}
    orig = sec
    sec, nr = remove_ruler(sec, ruler_ids)
    sec, nt = fix_title(sec)
    header, left = _new_pp_left(header)
    sec, nw = fix_wordbox(sec, left)
    rep = []
    sec = paginate(sec, Est(header), rep)
    if report:
        return rep
    sec, nl = add_logo(sec)
    if nl or LOGO_ID in sec:
        n = 'BinData/%s.png' % LOGO_ID
        with open(LOGO_PNG, 'rb') as f:
            data[n] = f.read()
        if n not in names:
            zi = zipfile.ZipInfo(n, infos['Contents/section0.xml'].date_time)
            zi.compress_type = zipfile.ZIP_DEFLATED
            infos[n] = zi
            names.insert(names.index('Contents/section0.xml') + 1, n)
        if 'id="%s"' % LOGO_ID not in hpf:
            hpf = hpf.replace('</opf:manifest>', '<opf:item id="%s" href="%s" media-type="image/png" isEmbeded="1"/></opf:manifest>' % (LOGO_ID, n), 1)
        if '<hh:binDataList' in header and 'BinData="%s.png"' % LOGO_ID not in header:
            i = max([int(x) for x in re.findall(r'<hh:binItem id="(\d+)"', header)] or [-1]) + 1
            header = header.replace('</hh:binDataList>', '<hh:binItem id="%d" Type="Embedding" BinData="%s.png" Format="png"/></hh:binDataList>' % (i, LOGO_ID), 1)
    # 쓰지 않는 그림 빼기
    used = set(re.findall(r'binaryItemIDRef="(BIN\d+)"', sec))
    for b in sorted(ruler_ids - used):
        for n in [n for n in names if n.startswith('BinData/%s.' % b)]:
            names.remove(n)
            prv = data.pop(n)
            if 'Preview/PrvImage.png' in data and data['Preview/PrvImage.png'] == prv:
                other = [m for m in names if m.startswith('BinData/') and m.endswith('.png')]
                if other:
                    data['Preview/PrvImage.png'] = data[other[0]]
        hpf = re.sub(r'<opf:item id="%s"[^>]*/>' % b, '', hpf)
        header = re.sub(r'<hh:binItem[^>]*BinData="%s"[^>]*/>' % b, '', header)
    if '<hh:binDataList' in header:
        cnt = len(re.findall(r'<hh:binItem ', header))
        header = re.sub(r'<hh:binDataList itemCnt="\d+"', '<hh:binDataList itemCnt="%d"' % cnt, header)
    data['Contents/section0.xml'] = sec.encode('utf-8')
    data['Contents/header.xml'] = header.encode('utf-8')
    data['Contents/content.hpf'] = hpf.encode('utf-8')
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w') as zo:
        for n in names:
            zi = infos[n]
            zo.writestr(zi, data[n], compress_type=zi.compress_type)
    new = buf.getvalue()
    with open(path, 'rb') as f:
        old = f.read()
    if new != old:
        with open(path, 'wb') as f:
            f.write(new)
        return True, nr, nt, nw, rep
    return False, nr, nt, nw, rep


def targets(args):
    if args:
        return args
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
    return sorted(glob.glob(os.path.join(root, 'grade[3-6]/math/*/sheets/*활동지*.hwpx')))


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'report':
        for f in targets(a[1:]):
            r = fix_file(f, report=True)
            print(os.path.relpath(f), ' '.join('/'.join(map(str, x)) for x in r))
        sys.exit()
    ch = 0
    for f in targets(a):
        c, nr, nt, nw, rep = fix_file(f)
        ch += c
        over = [x for x in rep if x[0] > 2]
        print(('고침 ' if c else '그대로 ') + os.path.relpath(f), '자 %d · 제목 %d · 낱말 상자 %d' % (nr, nt, nw),
              '· 쪽 ' + ' '.join(str(x[0]) for x in rep) + (' ⚠ 두 쪽 넘는 차시 %d' % len(over) if over else ''))
    print('바뀐 파일', ch)
