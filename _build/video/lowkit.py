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
