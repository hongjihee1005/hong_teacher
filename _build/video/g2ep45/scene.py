"""「수학 원리 돋보기」 2학년 45화 — 몇 시 몇 분(1분 단위) (2-2 4단원 시각과 시간 3차시, 화 코드 2-2-4-b)

작은 눈금 한 칸은 1분 → 4시 17분 읽기(15분에서 2칸 더) → 1분 단위로 시각 나타내기
→ 디지털시계와 견주기 / 해 볼까요 2문제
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


class G2Ep45(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 45
    EP_TITLE = "몇 시 몇 분(1분 단위)"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.tick()
        self.read()
        self.digital()
        self.qa("해 볼까요?", "몇 시 몇 분일까요?", "몇 시 몇 분?",
                "해 볼까요? 시계를 보고 몇 시 몇 분인지 읽어 보세요.",
                f"10시 40분에서 3칸 더 → {g('10시 43분')}", f"{g('10시 43분')}", "짧은바늘은 10과 11 사이, 긴바늘은 8에서 작은 눈금 3칸 더 갔어요. 40분에 3분을 더해 10시 43분이에요.",
                qsize=56, qy=-0.5, ay=-1.5, pic=clk(10, 43, 1.2, (0, 1.3, 0)))
        self.qa("해 볼까요? 2", "6시 28분일 때 긴바늘은\n어디를 가리킬까요?", "긴바늘은 어디?",
                "하나 더 해 볼까요? 6시 28분일 때 긴바늘은 어디를 가리킬까요?",
                f"25분(숫자 5)에서 작은 눈금 {g('3칸')} 더", "5에서 3칸 더", "숫자 5가 25분이니까, 거기서 작은 눈금 3칸을 더 간 곳을 가리켜요.", qsize=60, last=True)
        self.closing(f"작은 눈금 한 칸은 {b('1분')}이에요\n숫자로 몇 분까지 세고, 남은 작은 눈금을 더해요",
                     next_preview="2학년 46화 · 몇 시 몇 분 전")
        self.wait(0.5)

    def tick(self):
        self.section("작은 눈금 한 칸은 1분")
        ck = clk(4, 0, 1.6, (-4.4, 0.3, 0))
        self.say("작은 눈금", "시계에는 숫자 사이에 작은 눈금이 5칸씩 있어요. 긴바늘이 작은 눈금 한 칸을 움직이면 1분이 지나요.")
        self.play(FadeIn(ck), run_time=0.6)
        for mm in (1, 2, 3, 4, 5):
            set_time(self, ck, 4, mm, 0.35)
        t = R(M(f"작은 눈금 1칸 = {b('1분')}\n한 바퀴는 {g('60칸')} = 60분", 52), 0.4)
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("4시 17분 읽기")
        ck = clk(4, 17, 1.6, (-4.4, 0.3, 0))
        self.say("4시 몇 분?", "이 시계는 몇 시 몇 분일까요? 짧은바늘은 4와 5 사이에 있어요.")
        self.play(FadeIn(ck), run_time=0.6)
        t1 = R(M(f"숫자 3 → 15분", 50), 1.3)
        t2 = R(M(f"작은 눈금 2칸 더 → 15 + 2 = {b('17분')}", 50), 0.3)
        t3 = R(M(f"{g('4시 17분')}", 72), -0.8)
        self.say("15분에서 2칸 더", "긴바늘은 3을 지나 작은 눈금 2칸을 더 갔어요. 3은 15분이니까 2분을 더해 17분. 4시 17분이에요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def digital(self):
        self.section("디지털시계와 견주기")
        ck = clk(4, 17, 1.4, (-3.2, 0.65, 0))
        dg = VGroup(RoundedRectangle(width=3.6, height=1.6, corner_radius=0.2, fill_color=INK, fill_opacity=1, stroke_width=0), T("4:17", 90, "#7CFC9A"))
        dg[1].move_to(dg[0]); dg.move_to([2.8, 0.65, 0])
        self.say("4:17", "디지털시계에는 4:17로 나타나요. 앞의 4는 시, 뒤의 17은 분이에요. 두 시계가 같은 시각을 나타내요.")
        self.play(FadeIn(ck), FadeIn(dg), run_time=0.7)
        t = M("쌍점(:) 앞은 시, 뒤는 분", 50).move_to([0, -1.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
