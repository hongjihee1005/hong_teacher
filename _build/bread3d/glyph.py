"""나눔고딕 굵은체(SIL OFL 1.1, NanumGothic-ExtraBold)의 글자 테두리를 3D 글자용 길로 뽑음. pick(글자들, 글꼴 파일) → {글자: [너비, 길]} (글자 크기 1 = 100)
틀린 보기에만 나오는 글자(굑·됬…)까지 한 글꼴에 있어야 모양으로 답이 드러나지 않음 → 한글 11,172자가 모두 있는 글꼴만 쓸 것(주아·도현은 약 2,350자라 안 됨)"""
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
class P(BasePen):
    def __init__(s, gs, k): super().__init__(gs); s.k = k; s.o = []
    def f(s, *p): return ' '.join(f'{round(x * s.k)} {round(y * s.k)}' for x, y in p)
    def _moveTo(s, p): s.o.append('M' + s.f(p))
    def _lineTo(s, p): s.o.append('L' + s.f(p))
    def _qCurveToOne(s, a, b): s.o.append('Q' + s.f(a, b))
    def _curveToOne(s, a, b, c): s.o.append('C' + s.f(a, b, c))
    def _closePath(s): s.o.append('Z')
def pick(chars, font):
    F = TTFont(font); m = F.getBestCmap(); gs = F.getGlyphSet(); k = 100 / F['head'].unitsPerEm; R = {}
    for c in sorted(set(chars)):
        if c == ' ': continue
        assert ord(c) in m, ('글꼴에 없는 글자', c); g = m[ord(c)]; p = P(gs, k); gs[g].draw(p); R[c] = [round(gs[g].width * k), ''.join(p.o)]
    return R
