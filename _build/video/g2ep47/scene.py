"""「수학 원리 돋보기」 2학년 47화 — 1시간 = 60분 (2-2 4단원 시각과 시간 5차시, 화 코드 2-2-4-d)

긴바늘이 한 바퀴 돌면 60분 = 1시간, 짧은바늘은 숫자 한 칸 → 시간 띠 → 1시간 20분 = 80분
→ 걸린 시간 구하기(시작 시각과 끝난 시각) / 해 볼까요 2문제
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


def band(start_h, start_m, end_h, end_m, x0=-5.6, x1=5.6, y=0.0, h0=None, h1=None):
    """시간 띠: h0시 ~ h1시를 10분 칸으로, start~end 색칠"""
    h0 = start_h if h0 is None else h0
    h1 = (end_h + (1 if end_m else 0)) if h1 is None else h1
    n = (h1 - h0) * 6
    w = (x1 - x0) / n
    cells = VGroup()
    s = (start_h - h0) * 6 + start_m // 10
    e = (end_h - h0) * 6 + end_m // 10
    for k in range(n):
        cells.add(Rectangle(width=w, height=0.6, fill_color=GREEN if s <= k < e else "#FFFFFF", fill_opacity=0.6 if s <= k < e else 1, stroke_color=INK, stroke_width=2).move_to([x0 + w * (k + 0.5), y, 0]))
    labs = VGroup(*[T(f"{h0 + j}시", 28, INK).move_to([x0 + w * 6 * j, y + 0.55, 0]) for j in range(h1 - h0 + 1)])
    return VGroup(cells, labs)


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


class G2Ep47(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 47
    EP_TITLE = "1시간 = 60분"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.lap()
        self.strip()
        self.convert()
        self.elapsed()
        self.qa("해 볼까요?", f"1시간 30분 = {o('□')}분", "몇 분일까요?", "해 볼까요? 1시간 30분은 몇 분일까요?",
                f"60분 + 30분 = {g('90분')}", f"{g('90분')}", "1시간은 60분이니까 60분과 30분을 더해 90분이에요.", qsize=84)
        self.qa("해 볼까요? 2", f"75분 = {o('□')}시간 {o('□')}분", "몇 시간 몇 분?", "하나 더 해 볼까요? 75분은 몇 시간 몇 분일까요?",
                f"60분 + 15분 → {g('1시간 15분')}", f"{g('1시간 15분')}", "75분은 60분과 15분이에요. 60분이 1시간이니까 1시간 15분이에요.", qsize=84, last=True)
        self.closing(f"긴바늘이 한 바퀴 도는 데 걸리는 시간은 {g('60분 = 1시간')}\n1시간 20분 = 80분",
                     next_preview="2학년 48화 · 걸린 시간")
        self.wait(0.5)

    def lap(self):
        self.section("긴바늘이 한 바퀴")
        ck = clk(1, 0, 1.6, (-4.4, 0.3, 0))
        self.say("1시에서 2시까지", "1시에서 긴바늘이 한 바퀴를 돌면 2시가 돼요. 긴바늘은 작은 눈금 60칸을 지나요.")
        self.play(FadeIn(ck), run_time=0.6)
        for mm in (15, 30, 45):
            set_time(self, ck, 1, mm, 0.5)
        set_time(self, ck, 2, 0, 0.5)
        t = R(M(f"긴바늘 한 바퀴 = {b('60분')} = {g('1시간')}\n짧은바늘은 숫자 {o('한 칸')}", 50), 0.3)
        self.say("60분은 1시간", "60분을 1시간이라고 해요. 그동안 짧은바늘은 숫자 1에서 2로 한 칸 움직였어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def strip(self):
        self.section("시간 띠")
        bd = band(1, 0, 3, 0, h0=1, h1=3, y=0.6)
        self.say("10분씩 6칸이 1시간", "시간 띠는 한 칸이 10분이에요. 6칸이 모이면 60분, 1시간이에요.")
        self.play(FadeIn(bd), run_time=0.8)
        t = M(f"10분 × 6칸 = 60분 = 1시간", 54).move_to([0, -0.8, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def convert(self):
        self.section("시간과 분 바꾸기")
        t1 = M(f"1시간 20분 = 60분 + 20분 = {g('80분')}", 58).move_to([0, 1.1, 0])
        t2 = M(f"100분 = 60분 + 40분 = {g('1시간 40분')}", 58).move_to([0, -0.1, 0])
        self.say("60분을 기준으로", "1시간 20분은 60분과 20분을 더해 80분. 거꾸로 100분은 60분과 40분이니까 1시간 40분이에요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def elapsed(self):
        self.section("걸린 시간 구하기")
        a = clk(9, 10, 1.2, (-4.4, 1.0, 0))
        c = clk(9, 50, 1.2, (-1.4, 1.0, 0))
        la = T("시작 9시 10분", 30, INK).next_to(a, DOWN, buff=0.15)
        lc = T("끝 9시 50분", 30, INK).next_to(c, DOWN, buff=0.15)
        self.say("그림 그리기", "그림 그리기를 9시 10분에 시작해서 9시 50분에 끝냈어요. 걸린 시간은 몇 분일까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.7)
        bd = band(9, 10, 9, 50, x0=0.8, x1=6.2, y=1.0, h0=9, h1=10)
        self.play(FadeIn(bd), run_time=0.6)
        t = M(f"10분씩 4칸 → {g('40분')}", 56).move_to([3.5, -0.4, 0])
        self.say("40분", "시간 띠에서 색칠한 칸이 4칸, 10분씩 4칸이니까 40분 걸렸어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
