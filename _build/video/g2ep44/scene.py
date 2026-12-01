"""「수학 원리 돋보기」 2학년 44화 — 몇 시 몇 분(5분 단위) (2-2 4단원 시각과 시간 2차시, 화 코드 2-2-4-a)

긴바늘이 숫자 1을 가리키면 5분 → 숫자마다 5분씩(5단과 같아요) → 짧은바늘은 시, 긴바늘은 분
→ 3시 25분 읽기 → 짧은바늘이 두 숫자 사이에 있을 때 / 해 볼까요 2문제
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


class G2Ep44(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 44
    EP_TITLE = "몇 시 몇 분(5분 단위)"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.five()
        self.read()
        self.between()
        self.qa("해 볼까요?", "몇 시 몇 분일까요?", "몇 시 몇 분?",
                "해 볼까요? 시계를 보고 몇 시 몇 분인지 읽어 보세요. 짧은바늘은 7과 8 사이, 긴바늘은 9를 가리켜요.",
                f"{g('7시 45분')}", f"{g('7시 45분')}", "짧은바늘이 7과 8 사이이니 7시, 긴바늘이 9이니 5 곱하기 9는 45분. 7시 45분이에요.",
                qsize=56, qy=-0.5, ay=-1.5, pic=clk(7, 45, 1.2, (0, 1.3, 0)))
        self.qa("해 볼까요? 2", "긴바늘이 숫자 4를 가리키면 몇 분일까요?", "숫자 4는 몇 분?",
                "하나 더 해 볼까요? 긴바늘이 숫자 4를 가리키면 몇 분일까요?",
                f"5 × 4 = {g('20')} → {g('20분')}", f"{g('20분')}", "숫자 하나가 5분이니까 5 곱하기 4는 20. 20분이에요.", qsize=60, last=True)
        self.closing(f"짧은바늘은 {o('시')}, 긴바늘은 {b('분')}을 나타내요\n긴바늘이 숫자 1을 가리키면 5분, 숫자마다 5분씩 늘어요",
                     next_preview="2학년 45화 · 몇 시 몇 분(1분 단위)")
        self.wait(0.5)

    def five(self):
        self.section("숫자 하나는 5분")
        ck = clk(3, 0, 1.6, (-4.4, 0.4, 0))
        self.say("긴바늘이 1로", "긴바늘이 12에서 1까지 움직이면 작은 눈금 5칸을 지나요. 이때 5분이 지난 거예요.")
        self.play(FadeIn(ck), run_time=0.6)
        set_time(self, ck, 3, 5, 1.0)
        rows = VGroup(*[T(f"{k} → {5 * k}분", 36, INK) for k in range(1, 12)]).arrange_in_grid(rows=6, buff=(0.6, 0.12), flow_order="dr").move_to([3.0, 0.4, 0])
        self.say("5씩 늘어요", "긴바늘이 2를 가리키면 10분, 3이면 15분 … 11이면 55분. 5단 곱셈구구와 같아요.")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.1), run_time=1.4)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("몇 시 몇 분 읽기")
        ck = clk(3, 25, 1.6, (-4.4, 0.4, 0))
        self.say("3시 25분", "이 시계는 몇 시 몇 분일까요?")
        self.play(FadeIn(ck), run_time=0.6)
        t1 = R(M(f"짧은바늘: 3과 4 사이 → {o('3시')}", 48), 1.2)
        t2 = R(M(f"긴바늘: 5 → 5 × 5 = {b('25분')}", 48), 0.3)
        t3 = R(M(f"{g('3시 25분')}", 72), -0.8)
        self.say("짧은바늘은 시, 긴바늘은 분", "짧은바늘은 시를 나타내요. 3과 4 사이에 있으니 3시. 긴바늘은 분을 나타내요. 5를 가리키니 25분. 3시 25분이에요.")
        self.play(Indicate(ck[3], color=ORANGE), FadeIn(t1), run_time=0.7)
        self.play(Indicate(ck[4], color=BLUE), FadeIn(t2), run_time=0.7)
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def between(self):
        self.section("짧은바늘이 숫자 사이에 있으면")
        ck = clk(8, 50, 1.6, (-4.4, 0.4, 0))
        self.say("8과 9 사이", "짧은바늘이 9에 가까워 보여도, 아직 9를 지나지 않았으면 8시예요. 긴바늘이 10을 가리키니 50분. 8시 50분이에요.")
        self.play(FadeIn(ck), run_time=0.6)
        t = R(M(f"짧은바늘이 지나간 숫자를 읽어요\n→ {g('8시 50분')}", 50), 0.4)
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)
