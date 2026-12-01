"""「수학 원리 돋보기」 2학년 46화 — 몇 시 몇 분 전 (2-2 4단원 시각과 시간 4차시, 화 코드 2-2-4-c)

2시 55분 → 3시가 되려면 5분 더 → 3시 5분 전 → 2시 50분 = 3시 10분 전
→ 언제 '전'으로 말할까(약속 시각) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, PI, Arrow, Circle, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, Line, Polygon,
                   Rectangle, RoundedRectangle, Square, SurroundingRectangle, Transform, Triangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import (LowScene, RED, PURPLE, YELLOW, blocks, bar, cube, cubes, dot, dots, flat100, kid, number_line, poly, ruler, stick10,
                    tens_ones, unit1, cube1000, place_table, vcalc, clock, ten_frame)


import math
import numpy as np


def clk(h, m, r=1.6, center=(0, 0, 0)):
    """눈금 시계: VGroup(판, 눈금, 숫자, 짧은바늘, 긴바늘, 점)"""
    from manim import Dot
    c = np.array(center, dtype=float)
    face = Circle(radius=r, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=6).move_to(c)
    tk = VGroup()
    for k in range(60):
        a = math.radians(6 * k)
        d = np.array([math.sin(a), math.cos(a), 0])
        tk.add(Line(c + d * r * (0.86 if k % 5 == 0 else 0.92), c + d * r * 0.98, color=INK, stroke_width=4 if k % 5 == 0 else 2))
    nums = VGroup(*[T(str(k), int(r * 20), INK).move_to(c + 0.70 * r * np.array([math.sin(math.radians(30 * k)), math.cos(math.radians(30 * k)), 0])) for k in range(1, 13)])
    am = math.radians(6 * m)
    ah = math.radians(30 * (h % 12) + 0.5 * m)
    mh = Line(c, c + 0.84 * r * np.array([math.sin(am), math.cos(am), 0]), color=BLUE, stroke_width=7)
    hh = Line(c, c + 0.5 * r * np.array([math.sin(ah), math.cos(ah), 0]), color=ORANGE, stroke_width=11)
    return VGroup(face, tk, nums, hh, mh, Dot(c, radius=0.08, color=INK))


def R(mob, y, x0=-2.0, wmax=7.6):
    """오른쪽 글: 왼쪽 끝을 x0에 맞추고 너무 길면 줄임"""
    if mob.width > wmax:
        mob.scale(wmax / mob.width)
    return mob.move_to([0, y, 0]).align_to([x0, 0, 0], LEFT)


def set_time(S, ck, h, m, run_time=1.0):
    """시계 바늘을 h시 m분으로 옮김(Transform)"""
    from manim import Transform
    new = clk(h, m, ck[0].width / 2, ck[0].get_center())
    S.play(Transform(ck[3], new[3]), Transform(ck[4], new[4]), run_time=run_time)


class G2Ep46(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 46
    EP_TITLE = "몇 시 몇 분 전"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.before()
        self.ten()
        self.when()
        self.qa("해 볼까요?", f"5시 50분은 6시 {o('□')}분 전", "□에 알맞은 수는?",
                "해 볼까요? 5시 50분은 6시 몇 분 전일까요?",
                f"6시까지 10분 → 6시 {g('10')}분 전", f"{g('10')}분 전", "5시 50분에서 10분이 더 지나면 6시가 돼요. 그래서 6시 10분 전이에요.", qsize=80)
        self.qa("해 볼까요? 2", f"8시 5분 전은 {o('□')}시 {o('□')}분", "몇 시 몇 분?",
                "하나 더 해 볼까요? 8시 5분 전은 몇 시 몇 분일까요?",
                f"8시에서 5분 앞 → {g('7시 55분')}", f"{g('7시 55분')}", "8시가 되기 5분 전이니까 7시 55분이에요.", qsize=80, last=True)
        self.closing(f"2시 55분은 3시가 되기 5분 전 → {b('3시 5분 전')}\n같은 시각을 두 가지로 읽을 수 있어요",
                     next_preview="2학년 47화 · 1시간 = 60분")
        self.wait(0.5)

    def before(self):
        self.section("3시 5분 전")
        ck = clk(2, 55, 1.6, (-4.4, 0.3, 0))
        self.say("2시 55분", "이 시계는 2시 55분이에요. 3시가 되려면 몇 분이 더 지나야 할까요?")
        self.play(FadeIn(ck), run_time=0.6)
        from manim import Arc
        arc = Arc(radius=1.35, start_angle=PI / 2 + PI / 6, angle=-PI / 6, color=RED, stroke_width=8).move_arc_center_to([-4.4, 0.3, 0])
        self.play(Create(arc), run_time=0.6)
        t1 = R(M(f"5분 더 지나면 3시", 52), 1.2)
        t2 = R(M(f"2시 55분 = {g('3시 5분 전')}", 60), 0.0)
        self.say("3시 5분 전", "5분이 더 지나면 3시가 돼요. 그래서 2시 55분을 3시 5분 전이라고도 말해요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ten(self):
        self.section("10분 전, 15분 전")
        a = clk(2, 50, 1.3, (-4.2, 0.6, 0))
        c = clk(6, 45, 1.3, (0.4, 0.6, 0))
        la = M(f"2시 50분\n= {g('3시 10분 전')}", 40).next_to(a, DOWN, buff=0.2)
        lc = M(f"6시 45분\n= {g('7시 15분 전')}", 40).next_to(c, DOWN, buff=0.2)
        self.say("다음 시각까지", "2시 50분은 3시까지 10분이 남았으니 3시 10분 전, 6시 45분은 7시까지 15분이 남았으니 7시 15분 전이에요.")
        self.play(FadeIn(a), FadeIn(la), run_time=0.6)
        self.play(FadeIn(c), FadeIn(lc), run_time=0.6)
        t = M("60에서\n분을 빼요", 46).move_to([4.6, 0.6, 0])
        self.play(FadeIn(t), run_time=0.4)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def when(self):
        self.section("언제 '전'으로 말할까요?")
        t1 = M("\"수업이 9시에 시작해. 지금 9시 5분 전이야!\"", 52).move_to([0, 1.0, 0])
        self.say("약속 시각까지", "약속 시각이나 시작 시각이 얼마 남지 않았을 때 몇 시 몇 분 전이라고 말하면, 남은 시간을 바로 알 수 있어 편리해요.")
        self.play(FadeIn(t1), run_time=0.6)
        t2 = M(f"8시 55분 = 9시 5분 전 → {o('5분 남았어요')}", 52).move_to([0, -0.4, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
