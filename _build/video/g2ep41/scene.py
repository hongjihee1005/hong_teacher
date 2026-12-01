"""「수학 원리 돋보기」 2학년 41화 — 길이의 합 (2-2 3단원 길이 재기 4차시, 화 코드 2-2-3-c)

두 막대를 이으면? 1 m 30 cm + 1 m 20 cm → m는 m끼리, cm는 cm끼리 → 2 m 50 cm
→ 세로로 계산하기 → 몇 cm로 바꾸어 더하기 / 해 볼까요 2문제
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




class G2Ep41(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 41
    EP_TITLE = "길이의 합"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.join()
        self.column()
        self.over()
        self.qa("해 볼까요?", "2 m 15 cm + 3 m 40 cm = ?", "길이의 합은?", "해 볼까요? 2 미터 15 센티미터 더하기 3 미터 40 센티미터는 얼마일까요?",
                f"m: 2 + 3 = 5 · cm: 15 + 40 = 55 → {g('5 m 55 cm')}", f"{g('5 m 55 cm')}", "미터는 미터끼리 2 더하기 3은 5, 센티미터는 센티미터끼리 15 더하기 40은 55. 5 미터 55 센티미터예요.", qsize=76, asize=52)
        self.qa("해 볼까요? 2", "끈 1 m 25 cm와 끈 60 cm를 이으면\n모두 몇 m 몇 cm일까요? (매듭은 생각하지 않아요)", "이은 길이는?",
                "하나 더 해 볼까요? 끈 1 미터 25 센티미터와 60 센티미터를 이으면 모두 몇 미터 몇 센티미터일까요? 매듭은 생각하지 않아요.",
                f"1 m 25 cm + 60 cm = {g('1 m 85 cm')}", f"{g('1 m 85 cm')}", "센티미터끼리 25 더하기 60은 85, 미터는 1 그대로. 1 미터 85 센티미터예요.", qsize=50, asize=64, last=True)
        self.closing(f"길이의 합은 {b('m는 m끼리')}, {o('cm는 cm끼리')} 더해요\n몇 cm로 바꾸어 더해도 같아요",
                     next_preview="2학년 42화 · 길이의 차")
        self.wait(0.5)

    def join(self):
        self.section("두 막대 잇기")
        a = VGroup(bar(5.2, BLUE, 0.5), )
        c = VGroup(bar(4.8, ORANGE, 0.5), )
        a.move_to([-2.6, 1.6, 0]); c.move_to([2.4, 0.8, 0])
        la = T("1 m 30 cm", 34, INK).next_to(a, UP, buff=0.1)
        lc = T("1 m 20 cm", 34, INK).next_to(c, UP, buff=0.1)
        self.say("두 막대", "1 미터 30 센티미터인 막대와 1 미터 20 센티미터인 막대를 이으면 모두 얼마일까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.7)
        self.play(VGroup(c, lc).animate.next_to(a, RIGHT, buff=0).align_to(a, DOWN), run_time=0.8)
        self.play(lc.animate.next_to(c, UP, buff=0.1), run_time=0.2)
        t = M(f"m끼리: 1 + 1 = {b('2')} · cm끼리: 30 + 20 = {o('50')} → {g('2 m 50 cm')}", 48).move_to([0, -0.8, 0])
        self.say("m끼리, cm끼리", "미터는 미터끼리 1 더하기 1은 2, 센티미터는 센티미터끼리 30 더하기 20은 50. 2 미터 50 센티미터예요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로로 계산하기")
        rows = VGroup(M("    1 m  30 cm", 64), M("+  1 m  20 cm", 64)).arrange(DOWN, buff=0.15, aligned_edge=RIGHT).move_to([-2.0, 1.0, 0])
        ln = Line(rows.get_corner(DOWN + LEFT) + DOWN * 0.15, rows.get_corner(DOWN + RIGHT) + DOWN * 0.15, color=INK, stroke_width=5)
        res = M(f"{g('2 m  50 cm')}", 64).next_to(ln, DOWN, buff=0.2).align_to(rows, RIGHT)
        self.say("단위를 맞추어", "세로로 쓸 때는 미터는 미터끼리, 센티미터는 센티미터끼리 줄을 맞추어 써요.")
        self.play(FadeIn(rows), Create(ln), run_time=0.7)
        self.play(FadeIn(res), run_time=0.6)
        t = M("같은 단위끼리\n계산해요", 54).move_to([3.6, 0.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def over(self):
        self.section("cm로 바꾸어 더하기")
        t1 = M("1 m 30 cm + 1 m 20 cm", 66).move_to([0, 1.5, 0])
        t2 = M(f"130 cm + 120 cm = {o('250 cm')}", 60).move_to([0, 0.4, 0])
        t3 = M(f"250 cm = {g('2 m 50 cm')}", 60).move_to([0, -0.7, 0])
        self.say("몇 cm로 바꾸어", "다른 방법도 있어요. 두 길이를 몇 센티미터로 바꾸면 130 센티미터와 120 센티미터. 더하면 250 센티미터예요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.say("다시 m와 cm로", "250 센티미터를 다시 바꾸면 2 미터 50 센티미터. 같은 답이 나와요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
