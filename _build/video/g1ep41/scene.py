"""「수학 원리 돋보기」 1학년 41화 — 더하는 수가 1 커지면 합은? (1-2 4단원 덧셈과 뺄셈(2) 5차시, 화 코드 1-2-4-b)

7 + 4, 7 + 5, 7 + 6 → 더하는 수가 1씩 커지면 합도 1씩 커져요 → 4 + 8, 5 + 8, 6 + 8 (더해지는 수가 커져도 같아요)
→ 덧셈표에서 합이 같은 식 찾기(대각선: 9 + 4, 8 + 5, 7 + 6) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Square, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, cubes


class G1Ep41(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 41
    EP_TITLE = "더하는 수가 1 커지면 합은?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.grow_second()
        self.grow_first()
        self.table()
        self.practice()
        self.practice2()
        self.closing(f"더하는 수가 {b('1 커지면')} 합도 {b('1 커져요')}\n한 수는 1 커지고 다른 수는 1 작아지면 합은 같아요",
                     next_preview="1학년 42화 · (십몇) − (몇) = (몇)")
        self.wait(0.5)

    def grow_second(self):
        self.section("더하는 수가 1씩 커지면")
        rows = VGroup()
        for c in (4, 5, 6):
            cs = VGroup(cubes(7, BLUE, s=0.4), cubes(c, ORANGE, s=0.4)).arrange(RIGHT, buff=0.06)
            rows.add(VGroup(M(f"7 + {o(str(c))} = {g(str(7 + c))}", 54), cs).arrange(RIGHT, buff=0.6))
        rows.arrange(DOWN, buff=0.45, aligned_edge=LEFT).move_to([0, 0.6, 0])
        self.say("7 + 4, 7 + 5, 7 + 6", "7 더하기 4, 7 더하기 5, 7 더하기 6을 차례로 계산해 볼까요?")
        for r in rows:
            self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.6)
        t = M(f"더하는 수가 {o('1씩')} 커지면 합도 {g('1씩')} 커져요", 52).move_to([0, -1.8, 0])
        self.say("합도 1씩 커져요", "더하는 수가 1씩 커지면 합도 1씩 커져요. 11, 12, 13. 주황 모형이 하나씩 늘어나니까요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def grow_first(self):
        self.section("더해지는 수가 1씩 커지면")
        rows = VGroup(*[M(f"{b(str(a))} + 8 = {g(str(a + 8))}", 60) for a in (4, 5, 6)]).arrange(DOWN, buff=0.4).move_to([0, 0.6, 0])
        self.say("4 + 8, 5 + 8, 6 + 8", "이번에는 앞의 수가 커져요. 4 더하기 8, 5 더하기 8, 6 더하기 8.")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.4), run_time=1.4)
        t = M(f"더해지는 수가 1씩 커져도 합은 {g('1씩')} 커져요", 50).move_to([0, -1.6, 0])
        self.say("앞의 수가 커져도 같아요", "더해지는 수가 1씩 커져도 합이 1씩 커져요. 12, 13, 14.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("합이 같은 식 찾기")
        cells = VGroup()
        for r in range(4):
            for c in range(4):
                a, bb = 6 + r, 4 + c
                sq = Square(1.25, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3)
                cells.add(VGroup(sq, M(f"{a}+{bb}", 32).move_to(sq.get_center() + UP * 0.25), T(str(a + bb), 40, GREEN).move_to(sq.get_center() + DOWN * 0.27)))
        cells.arrange_in_grid(rows=4, buff=0.04).move_to([-2.4, 0.3, 0])
        self.say("덧셈표를 살펴봐요", "덧셈식을 표로 늘어놓았어요. 합이 13인 식을 모두 찾아볼까요?")
        self.play(FadeIn(cells, lag_ratio=0.03), run_time=1.0)
        idx = [r * 4 + c for r in range(4) for c in range(4) if (6 + r) + (4 + c) == 13]
        self.play(*[cells[i][0].animate.set_fill(YELLOW, opacity=0.6) for i in idx], run_time=0.8)
        t = M(f"9 + 4 · 8 + 5 · 7 + 6 · 6 + 7\n→ 한 수 {b('1 커지고')} 다른 수 {o('1 작아지면')}\n합은 {g('같아요')}", 44).move_to([3.6, 0.3, 0])
        self.say("비스듬한 줄에 13", "비스듬한 줄에 13이 모여 있어요. 한 수가 1 커지고 다른 수가 1 작아지면 합은 같아요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"8 + 6 = 14 이면 8 + 7 = {o('□')}", 80).move_to([0, 1.0, 0])
        self.say("8 + 7은?", "해 볼까요? 8 더하기 6은 14예요. 그러면 8 더하기 7은 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"더하는 수가 1 커졌으니 합도 1 커져요 → {g('15')}", 54).move_to([0, -1.0, 0])
        self.say(f"{g('15')}", "더하는 수가 6에서 7로 1 커졌으니 합도 14에서 1 커진 15예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"9 + 3 과 합이 같은 식은?\n① 8 + 4   ② 8 + 3   ③ 9 + 4", 64).move_to([0, 1.0, 0])
        self.say("합이 같은 식은?", "하나 더 해 볼까요? 9 더하기 3과 합이 같은 식은 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"9는 1 작아지고 3은 1 커진 {g('① 8 + 4')} (합 12)", 56).move_to([0, -1.2, 0])
        self.say(f"{g('1번')}", "1번 8 더하기 4예요. 9가 1 작아지고 3이 1 커져서 합은 똑같이 12예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
