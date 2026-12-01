"""「수학 원리 돋보기」 1·2학년 차시 영상(EPISODES_G12.md) 공통 부품 — 2026-12-01

    class G1Ep01(LowScene): GRADE, SEM = 1, 1 ...     # 화면 "1학년 1화", 학기마다 바탕색(series_style.THEMES)
    self.step(구역, [(글, 크기, y)], 자막, 나레이션)       # 글 몇 줄을 차례로 보여 주고 지움
    self.ask(문제, 자막, 나레이션, 답, 답 자막, 답 나레이션)  # 해 볼까요 → 생각해 보세요 → 답
    dots · ten_frame · clock(개념 차근차근과 같은 그림), cubes(연결 모형), stick10(10개 묶음), box3d · cyl · ball(입체 모양)

저학년 눈높이: 화면 글은 짧고 크게(본문 54~80), 설명은 나레이션이 맡음. 한 편 1~2분.
최종(선희 음성·배경음악·썸네일): $SP/run12.sh 가 render → voice → bgm → thumb 차례로.
"""
import numpy as np
from manim import DOWN, LEFT, RIGHT, UP, Circle, Ellipse, Line, Rectangle, RoundedRectangle, Square, VGroup

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, EpisodeScene, M, T
from conceptkit import RED, ConceptScene, clock, dot, dots, number_line, poly, ten_frame  # noqa: F401 (다시 내보냄)

PURPLE = "#8E5BD0"
YELLOW = "#F2C230"


class LowScene(EpisodeScene):
    """1·2학년 차시 영상 — 개념 차근차근의 step·ask를 그대로 씀(글은 더 크게 넘김)"""
    step = ConceptScene.step
    ask = ConceptScene.ask

    def closing(self, *a, **k):
        self.hide_chip()
        return super().closing(*a, **k)

    def qa(self, sec, q, sub, narr, a, asub, anarr, qsize=70, asize=60, qy=1.0, ay=-1.1, pic=None, last=False):
        """해 볼까요: 문제(글, 그림 pic 선택) → 생각해 보세요 5초 → 답"""
        from manim import FadeIn as _F
        from division import clear_stage as _cs
        self.section(sec)
        qq = M(q, qsize).move_to([0, qy, 0])
        self.say(sub, narr)
        self.play(*([_F(pic)] if pic is not None else []), _F(qq), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        aa = M(a, asize).move_to([0, ay, 0])
        self.say(asub, anarr)
        self.play(_F(aa), run_time=0.5)
        self.wait(1.4)
        self.settle()
        _cs(self, 0.6)
        if last:
            self.hide_chip()


def cube(color=BLUE, s=0.55):
    """연결 모형 한 칸(앞면 + 윗면 꼭지)"""
    body = Square(s, fill_color=color, fill_opacity=0.95, stroke_color=INK, stroke_width=3)
    knob = RoundedRectangle(width=s * 0.42, height=s * 0.18, corner_radius=0.04, fill_color=color, fill_opacity=0.95,
                            stroke_color=INK, stroke_width=2.5).next_to(body, UP, buff=0)
    return VGroup(body, knob)


def cubes(n, color=BLUE, s=0.55, vertical=False):
    """연결 모형 n개를 한 줄로 이어 붙임"""
    g = VGroup(*[cube(color, s) for _ in range(n)])
    if vertical:
        for k, c in enumerate(g):
            c.move_to([0, k * s, 0])
    else:
        for k, c in enumerate(g):
            c[0].move_to([k * s, 0, 0])
            c[1].next_to(c[0], UP, buff=0)
    return g


def stick10(color=BLUE, w=0.32, h=2.6):
    """10개 묶음(십 모형 막대) — 10칸으로 나뉜 세로 막대"""
    cells = VGroup(*[Rectangle(width=w, height=h / 10, fill_color=color, fill_opacity=0.9, stroke_color=INK, stroke_width=2)
                     .move_to([0, (k - 4.5) * h / 10, 0]) for k in range(10)])
    return cells


def unit1(color=ORANGE, s=0.26):
    """낱개(일 모형)"""
    return Square(s, fill_color=color, fill_opacity=0.95, stroke_color=INK, stroke_width=2)


def box3d(w=1.4, h=1.0, d=0.5, color=ORANGE):
    front = Rectangle(width=w, height=h, fill_color=color, fill_opacity=0.9, stroke_color=INK, stroke_width=4)
    top = poly([(-w / 2, h / 2), (w / 2, h / 2), (w / 2 + d, h / 2 + d * 0.6), (-w / 2 + d, h / 2 + d * 0.6)], color, 0.6, 4)
    side = poly([(w / 2, h / 2), (w / 2, -h / 2), (w / 2 + d, -h / 2 + d * 0.6), (w / 2 + d, h / 2 + d * 0.6)], color, 0.45, 4)
    return VGroup(side, top, front)


def cyl(w=1.0, h=1.4, color=BLUE):
    body = Rectangle(width=w, height=h, fill_color=color, fill_opacity=0.75, stroke_width=0)
    top = Ellipse(width=w, height=w * 0.35, fill_color=color, fill_opacity=0.5, stroke_color=INK, stroke_width=4).move_to(body.get_top())
    bot = Ellipse(width=w, height=w * 0.35, stroke_color=INK, stroke_width=4).move_to(body.get_bottom())
    ls = VGroup(Line(body.get_corner(UP + LEFT), body.get_corner(DOWN + LEFT), color=INK, stroke_width=4),
                Line(body.get_corner(UP + RIGHT), body.get_corner(DOWN + RIGHT), color=INK, stroke_width=4))
    return VGroup(body, bot, ls, top)


def ball(r=0.6, color=GREEN):
    return VGroup(Circle(radius=r, fill_color=color, fill_opacity=0.85, stroke_color=INK, stroke_width=4),
                  Circle(radius=r * 0.2, fill_color="#FFFFFF", fill_opacity=0.7, stroke_width=0).move_to([-r * 0.35, r * 0.35, 0]))


def kid(color=BLUE, s=1.0):
    """줄 선 친구(머리 + 몸) — 순서·몇째 장면"""
    head = Circle(radius=0.22 * s, fill_color="#FFE2C4", fill_opacity=1, stroke_color=INK, stroke_width=3)
    body = RoundedRectangle(width=0.55 * s, height=0.62 * s, corner_radius=0.16 * s, fill_color=color, fill_opacity=1,
                            stroke_color=INK, stroke_width=3)
    head.next_to(body, UP, buff=0.02)
    return VGroup(body, head)


def big_num(v, color=BLUE, size=150):
    return T(str(v), size, color)


def tens_ones(tens, ones, tcol=BLUE, ocol=ORANGE, h=2.2):
    """10개 묶음 tens개 + 낱개 ones개(낱개는 2줄로) — 몇십몇 장면"""
    g = VGroup(*[stick10(tcol, 0.3, h) for _ in range(tens)]).arrange(RIGHT, buff=0.18)
    u = VGroup(*[unit1(ocol, 0.3) for _ in range(ones)])
    if ones:
        u.arrange_in_grid(rows=2 if ones > 5 else 1, buff=0.1)
        u.next_to(g, RIGHT, buff=0.45) if tens else None
    return VGroup(g, u)


# ── 2학년 부품 (2026-12-01) ──
def flat100(color=GREEN, s=1.3):
    """백 모형(10×10 판)"""
    from manim import Line as _L
    sq = Square(s, fill_color=color, fill_opacity=0.85, stroke_color=INK, stroke_width=3)
    ls = VGroup()
    for k in range(1, 10):
        d = -s / 2 + s * k / 10
        ls.add(_L([d, -s / 2, 0], [d, s / 2, 0], color=INK, stroke_width=1),
               _L([-s / 2, d, 0], [s / 2, d, 0], color=INK, stroke_width=1))
    return VGroup(sq, ls)


def blocks(h, t, o, s=1.3, hcol=GREEN, tcol=BLUE, ocol=ORANGE):
    """백·십·일 모형 → VGroup(백들, 십들, 일들). 십 막대 높이 = 백 판 한 변"""
    fl = VGroup(*[flat100(hcol, s) for _ in range(h)])
    if h:
        fl.arrange_in_grid(rows=1 if h <= 4 else 2, buff=0.15)
    st = VGroup(*[stick10(tcol, s / 10 * 1.1, s) for _ in range(t)])
    if t:
        st.arrange(RIGHT, buff=0.1)
    un = VGroup(*[unit1(ocol, s / 10 * 1.4) for _ in range(o)])
    if o:
        un.arrange_in_grid(rows=2 if o > 5 else 1, buff=0.06)
    parts = [p for p in (fl, st, un) if len(p)]
    VGroup(*parts).arrange(RIGHT, buff=0.4, aligned_edge=DOWN)
    return VGroup(fl, st, un)


def ruler(n=10, unit=1.0, x0=-5.0, y=0.0, size=26, h=0.7):
    """n cm 자: 반환 VGroup(몸통, 눈금, 숫자), .x(v)"""
    from manim import Line as _L
    body = Rectangle(width=n * unit + 0.6, height=h, fill_color="#F7E7B4", fill_opacity=1, stroke_color=INK, stroke_width=3)
    body.move_to([x0 + n * unit / 2, y, 0])
    top = y + h / 2
    tk, lb = VGroup(), VGroup()
    for v in range(n + 1):
        x = x0 + v * unit
        tk.add(_L([x, top, 0], [x, top - h * 0.45, 0], color=INK, stroke_width=3))
        lb.add(T(str(v), size, INK).move_to([x, top - h * 0.7, 0]))
        if v < n:
            xm = x + unit / 2
            tk.add(_L([xm, top, 0], [xm, top - h * 0.28, 0], color=INK, stroke_width=2))
    g = VGroup(body, tk, lb)
    g.x = lambda v: x0 + v * unit
    g.top = top
    return g


def bar(w, color=BLUE, h=0.4):
    """길이 막대(색 테이프·종이띠)"""
    return Rectangle(width=w, height=h, fill_color=color, fill_opacity=0.9, stroke_color=INK, stroke_width=3)


def vcalc(a, c, res=None, op="+", carry=False, borrow=False, size=90):
    """두 자리 수 세로셈. 반환 VGroup(식, 선, [답 줄], [표시]) — 답 줄은 (부호칸, 십, 일)
    carry: 십의 자리 위에 작은 빨간 1 / borrow: 십의 자리 숫자에 빗금 + 위에 (십-1), 일의 자리 위에 10"""
    def row(v, sign=""):
        s = f"{v:>2}"
        sg = T(sign or "+", size, INK)
        if not sign:
            sg.set_opacity(0)
        d0 = T(s[0] if s[0] != " " else "0", size, BLUE)
        if s[0] == " ":
            d0.set_opacity(0)
        return VGroup(sg, d0, T(s[1], size, ORANGE)).arrange(RIGHT, buff=0.25)
    r1, r2 = row(a), row(c, op)
    g_ = VGroup(r1, r2).arrange(DOWN, buff=0.15, aligned_edge=RIGHT)
    ln = Line(g_.get_corner(DOWN + LEFT) + DOWN * 0.15, g_.get_corner(DOWN + RIGHT) + DOWN * 0.15, color=INK, stroke_width=5)
    out = VGroup(g_, ln)
    if res is not None:
        r3 = row(res)
        r3[1].set_color(GREEN); r3[2].set_color(GREEN)
        r3.next_to(ln, DOWN, buff=0.2).align_to(g_, RIGHT)
        out.add(r3)
    mk = VGroup()
    if carry:
        mk.add(T("1", int(size * 0.5), RED).next_to(r1[1], UP, buff=0.08))
    if borrow:
        t = int(f"{a:>2}"[0])
        sl = Line(r1[1].get_corner(DOWN + LEFT), r1[1].get_corner(UP + RIGHT), color=RED, stroke_width=5)
        mk.add(sl, T(str(t - 1), int(size * 0.5), RED).next_to(r1[1], UP, buff=0.08),
               T("10", int(size * 0.45), RED).next_to(r1[2], UP, buff=0.08))
    out.add(mk)
    return out


def cube1000(s=1.2, color=PURPLE):
    """천 모형(비스듬히 본 정육면체, 겉면에 10×10 줄)"""
    from manim import Line as _L
    d = s * 0.38
    front = flat100(color, s)
    top = poly([(-s / 2, s / 2), (s / 2, s / 2), (s / 2 + d, s / 2 + d * 0.7), (-s / 2 + d, s / 2 + d * 0.7)], color, 0.6, 3)
    side = poly([(s / 2, -s / 2), (s / 2 + d, -s / 2 + d * 0.7), (s / 2 + d, s / 2 + d * 0.7), (s / 2, s / 2)], color, 0.45, 3)
    return VGroup(side, top, front)


def place_table(digits, heads, cols, w=2.0, size=84):
    """자리 표: heads(위 칸 이름), digits(숫자), cols(색)"""
    g_ = VGroup()
    for k in range(len(digits)):
        box = Rectangle(width=w, height=1.4, stroke_color=INK, stroke_width=3)
        hd = Rectangle(width=w, height=0.6, fill_color=cols[k], fill_opacity=0.25, stroke_color=INK, stroke_width=3).next_to(box, UP, buff=0)
        g_.add(VGroup(hd, T(heads[k], 32, INK).move_to(hd), box, T(str(digits[k]), size, cols[k]).move_to(box)))
    return g_.arrange(RIGHT, buff=0)


def R(mob, y, x0=-0.8, wmax=7.2):
    """오른쪽 글: 왼쪽 끝을 x0에 맞추고 너무 길면 줄임"""
    if mob.width > wmax:
        mob.scale(wmax / mob.width)
    return mob.move_to([0, y, 0]).align_to([x0, 0, 0], LEFT)
