"""「수학 원리 돋보기」 2학년 38화 — 곱셈표와 바꾸어 곱하기 (2-2 2단원 곱셈구구 9차시, 화 코드 2-2-2-h)

곱셈표 만들기(줄마다 단) → 3 × 4와 4 × 3(배열을 돌려 보기) → 곱하는 두 수를 바꾸어도 곱은 같아요
→ 곱셈표를 대각선으로 접으면 같은 수끼리 만나요 → 곱셈표에서 12 찾기 / 해 볼까요 2문제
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


from conceptkit import table_rows, jumps


def groups(n, k, col, r=0.17):
    return VGroup(*[dots(n, col, cols=min(n, 5), step=0.4, r=r) for _ in range(k)]).arrange(RIGHT, buff=0.35)


class G2Ep38(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 38
    EP_TITLE = "곱셈표와 바꾸어 곱하기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.make_table()
        self.swap()
        self.fold()
        self.find12()
        self.qa("해 볼까요?", f"6 × 8 = 48이면 8 × 6 = {o('□')}", "□에 알맞은 수는?",
                "해 볼까요? 6 곱하기 8이 48이면 8 곱하기 6은 얼마일까요?",
                f"순서를 바꾸어도 곱은 같아요 → {g('48')}", f"{g('48')}", "곱하는 두 수의 순서를 바꾸어도 곱은 같아요. 8 곱하기 6도 48이에요.", qsize=72)
        self.qa("해 볼까요? 2", "곱셈표에서 곱이 18인 곱셈식을 모두 찾아보세요", "곱이 18인 곱셈식",
                "하나 더 해 볼까요? 곱셈표에서 곱이 18인 곱셈식을 모두 찾아보세요.",
                f"2 × 9, 3 × 6, 6 × 3, 9 × 2", "곱셈식 4개", "2 곱하기 9, 3 곱하기 6, 6 곱하기 3, 9 곱하기 2. 모두 18이에요.", qsize=54, last=True)
        self.closing(f"곱하는 두 수의 순서를 바꾸어도 {b('곱은 같아요')}\n3 × 4 = 4 × 3 = 12",
                     next_preview="2학년 39화 · 1 m는 몇 cm?")
        self.wait(0.5)

    def grid(self, cell=0.44):
        g_ = VGroup()
        for r in range(10):
            for c in range(10):
                sq = Square(cell, fill_color=GREEN if (r == 0 or c == 0) else "#FFFFFF", fill_opacity=0.3 if (r == 0 or c == 0) else 1, stroke_color=INK, stroke_width=1.5).move_to([c * cell, -r * cell, 0])
                if r == 0 and c == 0:
                    txt = T("×", 26, INK)
                elif r == 0:
                    txt = T(str(c), 26, INK)
                elif c == 0:
                    txt = T(str(r), 26, INK)
                else:
                    txt = T(str(r * c), 22, INK)
                g_.add(VGroup(sq, txt.move_to(sq)))
        return g_

    def make_table(self):
        self.section("곱셈표 만들기")
        gd = self.grid().move_to([-2.0, 0.0, 0])
        head_ = VGroup(*[gd[k] for k in range(10)], *[gd[10 * r] for r in range(1, 10)])
        body = VGroup(*[gd[10 * r + c] for r in range(1, 10) for c in range(1, 10)])
        self.say("곱셈표", "세로줄의 수와 가로줄의 수가 만나는 칸에 두 수의 곱을 쓰면 곱셈표가 돼요.")
        self.play(FadeIn(head_), run_time=0.6)
        self.play(LaggedStart(*[FadeIn(VGroup(*[gd[10 * r + c] for c in range(1, 10)])) for r in range(1, 10)], lag_ratio=0.2), run_time=2.0)
        t = M(f"줄마다\n1단, 2단 … 9단", 50).move_to([4.6, 0.6, 0])
        self.say("줄마다 단", "가로로 한 줄씩 보면 2단, 3단 … 9단의 곱이 차례로 있어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def swap(self):
        self.section("바꾸어 곱하기")
        arr = VGroup(*[dots(4, ORANGE, cols=4, step=0.5, r=0.18) for _ in range(3)]).arrange(DOWN, buff=0.2).move_to([-3.2, 1.0, 0])
        l1 = M("4씩 3줄: 4 × 3 = 12", 44).next_to(arr, DOWN, buff=0.35)
        self.say("4 곱하기 3", "구슬이 4개씩 3줄 있어요. 4 곱하기 3은 12.")
        self.play(FadeIn(arr), FadeIn(l1), run_time=0.6)
        arr2 = arr.copy()
        self.play(arr2.animate.rotate(-PI / 2).move_to([2.6, 1.0, 0]), run_time=1.2)
        l2 = M("3씩 4줄: 3 × 4 = 12", 44).next_to(arr2, DOWN, buff=0.35)
        self.say("돌려 보면 3 곱하기 4", "구슬판을 옆으로 돌리면 3개씩 4줄, 3 곱하기 4가 돼요. 구슬 수는 그대로 12개예요.")
        self.play(FadeIn(l2), run_time=0.5)
        t = M(f"4 × 3 = 3 × 4 → 순서를 바꾸어도 {b('곱은 같아요')}", 50).move_to([0, -1.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def fold(self):
        self.section("곱셈표를 접어 보면")
        gd = self.grid(0.44).move_to([-2.2, 0.0, 0])
        self.add(gd)
        diag = Line(gd[11][0].get_corner(UP + LEFT), gd[99][0].get_corner(DOWN + RIGHT), color=RED, stroke_width=5)
        self.say("대각선", "곱셈표에 1 곱하기 1부터 9 곱하기 9까지 비스듬히 선을 그어요.")
        self.play(Create(diag), run_time=0.8)
        a = gd[10 * 3 + 4]; c = gd[10 * 4 + 3]
        self.play(a[0].animate.set_fill(YELLOW, 1), c[0].animate.set_fill(YELLOW, 1), run_time=0.6)
        t = M(f"접으면 {o('같은 수')}끼리\n만나요\n3 × 4 와 4 × 3", 48).move_to([4.4, 0.4, 0])
        self.say("같은 수끼리 만나요", "이 선을 따라 접으면 3 곱하기 4와 4 곱하기 3처럼 같은 수끼리 만나요. 바꾸어 곱해도 곱이 같기 때문이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def find12(self):
        self.section("곱셈표에서 12 찾기")
        gd = self.grid(0.44).move_to([-2.2, 0.0, 0])
        self.add(gd)
        cells = [gd[10 * r + c] for r in range(1, 10) for c in range(1, 10) if r * c == 12]
        self.say("12는 어디에?", "곱셈표에서 12를 모두 찾아볼까요?")
        self.play(*[x[0].animate.set_fill(ORANGE, 0.8) for x in cells], run_time=0.8)
        t = M(f"2 × 6\n3 × 4\n4 × 3\n6 × 2", 54).move_to([4.4, 0.4, 0])
        self.say("4곳", "2 곱하기 6, 3 곱하기 4, 4 곱하기 3, 6 곱하기 2. 곱이 12인 칸은 4곳이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
