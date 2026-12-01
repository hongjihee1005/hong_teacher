"""「수학 원리 돋보기」 2학년 42화 — 길이의 차 (2-2 3단원 길이 재기 5차시, 화 코드 2-2-3-d)

두 막대의 길이 차 → 2 m 70 cm − 1 m 40 cm: m는 m끼리, cm는 cm끼리 → 1 m 30 cm
→ 세로로 계산하기 → 몇 cm로 바꾸어 빼기 → 남은 끈의 길이 / 해 볼까요 2문제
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




class G2Ep42(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 42
    EP_TITLE = "길이의 차"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.compare()
        self.column()
        self.cm_way()
        self.qa("해 볼까요?", "5 m 80 cm − 2 m 50 cm = ?", "길이의 차는?", "해 볼까요? 5 미터 80 센티미터 빼기 2 미터 50 센티미터는 얼마일까요?",
                f"m: 5 − 2 = 3 · cm: 80 − 50 = 30 → {g('3 m 30 cm')}", f"{g('3 m 30 cm')}", "미터끼리 5 빼기 2는 3, 센티미터끼리 80 빼기 50은 30. 3 미터 30 센티미터예요.", qsize=76, asize=52)
        self.qa("해 볼까요? 2", "리본 2 m 65 cm 중에서 1 m 20 cm를 썼어요.\n남은 리본은 몇 m 몇 cm일까요?", "남은 리본은?",
                "하나 더 해 볼까요? 리본 2 미터 65 센티미터 중에서 1 미터 20 센티미터를 썼어요. 남은 리본은 몇 미터 몇 센티미터일까요?",
                f"2 m 65 cm − 1 m 20 cm = {g('1 m 45 cm')}", f"{g('1 m 45 cm')}", "미터끼리 2 빼기 1은 1, 센티미터끼리 65 빼기 20은 45. 1 미터 45 센티미터가 남았어요.", qsize=50, asize=60, last=True)
        self.closing(f"길이의 차는 {b('m는 m끼리')}, {o('cm는 cm끼리')} 빼요\n2 m 70 cm − 1 m 40 cm = 1 m 30 cm",
                     next_preview="2학년 43화 · 길이 어림하기")
        self.wait(0.5)

    def compare(self):
        self.section("얼마나 더 길까요?")
        a = bar(10.0, BLUE, 0.5).move_to([0, 1.5, 0])
        c = bar(5.2, ORANGE, 0.5).next_to(a, DOWN, buff=0.3).align_to(a, LEFT)
        la = T("2 m 70 cm", 32, "#FFFFFF").move_to(a)
        lc = T("1 m 40 cm", 32, INK).move_to(c)
        self.say("두 줄넘기 줄", "줄넘기 줄 두 개의 길이가 2 미터 70 센티미터와 1 미터 40 센티미터예요. 긴 줄은 짧은 줄보다 얼마나 더 길까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.7)
        from manim import Brace
        br = Brace(Line(c.get_right(), [a.get_right()[0], c.get_y(), 0]), DOWN, buff=0.1)
        self.play(FadeIn(br), run_time=0.4)
        t = M(f"m끼리: 2 − 1 = {b('1')} · cm끼리: 70 − 40 = {o('30')} → {g('1 m 30 cm')}", 48).move_to([0, -0.9, 0])
        self.say("1 m 30 cm", "미터는 미터끼리 2 빼기 1은 1, 센티미터는 센티미터끼리 70 빼기 40은 30. 1 미터 30 센티미터 더 길어요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로로 계산하기")
        rows = VGroup(M("    2 m  70 cm", 64), M("−  1 m  40 cm", 64)).arrange(DOWN, buff=0.15, aligned_edge=RIGHT).move_to([-2.0, 1.0, 0])
        ln = Line(rows.get_corner(DOWN + LEFT) + DOWN * 0.15, rows.get_corner(DOWN + RIGHT) + DOWN * 0.15, color=INK, stroke_width=5)
        res = M(f"{g('1 m  30 cm')}", 64).next_to(ln, DOWN, buff=0.2).align_to(rows, RIGHT)
        self.say("단위를 맞추어", "세로로 쓸 때도 미터는 미터끼리, 센티미터는 센티미터끼리 줄을 맞추어 빼요.")
        self.play(FadeIn(rows), Create(ln), run_time=0.7)
        self.play(FadeIn(res), run_time=0.6)
        t = M("같은 단위끼리\n계산해요", 54).move_to([3.6, 0.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def cm_way(self):
        self.section("cm로 바꾸어 빼기")
        t1 = M("270 cm − 140 cm = 130 cm", 64).move_to([0, 1.0, 0])
        t2 = M(f"130 cm = {g('1 m 30 cm')}", 64).move_to([0, -0.2, 0])
        self.say("몇 cm로 바꾸어", "몇 센티미터로 바꾸어 빼도 돼요. 270 센티미터 빼기 140 센티미터는 130 센티미터, 1 미터 30 센티미터예요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
