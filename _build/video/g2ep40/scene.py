"""「수학 원리 돋보기」 2학년 40화 — 줄자로 재기 (2-2 3단원 길이 재기 3차시, 화 코드 2-2-3-b)

줄자 살펴보기(0의 위치, cm 눈금, 100 다음) → 재는 방법(0을 한쪽 끝에, 줄자를 곧게 펴서)
→ 사물함·교실 문 재기 → 몇 m 몇 cm와 몇 cm로 나타내기 / 해 볼까요 2문제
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




class G2Ep40(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 40
    EP_TITLE = "줄자로 재기"
    OUT_DIR = HERE

    def tape(self, lo, hi, x0=-5.6, unit=0.9, y=0.4):
        n = hi - lo
        body = Rectangle(width=n * unit + 0.4, height=0.8, fill_color="#F5D547", fill_opacity=1, stroke_color=INK, stroke_width=3).move_to([x0 + n * unit / 2, y, 0])
        tk = VGroup(); lb = VGroup()
        for k in range(n + 1):
            x = x0 + k * unit
            tk.add(Line([x, y + 0.4, 0], [x, y + 0.05, 0], color=INK, stroke_width=3))
            lb.add(T(str(lo + k), 26, RED if (lo + k) % 100 == 0 else INK).move_to([x, y - 0.15, 0]))
            if k < n:
                for j in range(1, 10):
                    xx = x + unit * j / 10
                    tk.add(Line([xx, y + 0.4, 0], [xx, y + (0.15 if j == 5 else 0.27), 0], color=INK, stroke_width=1.5))
        g_ = VGroup(body, tk, lb)
        g_.x = lambda v: x0 + (v - lo) * unit
        return g_

    def construct(self):
        self.opening()
        self.look()
        self.how()
        self.measure()
        self.qa("해 볼까요?", "줄자로 잰 사물함의 높이가 134 cm예요.\n몇 m 몇 cm일까요?", "몇 m 몇 cm?",
                "해 볼까요? 줄자로 잰 사물함의 높이가 134 센티미터예요. 몇 미터 몇 센티미터일까요?",
                f"{g('1 m 34 cm')}", f"{g('1 m 34 cm')}", "100 센티미터가 1 미터이니까 134 센티미터는 1 미터 34 센티미터예요.", qsize=56, asize=80)
        self.qa("해 볼까요? 2", "줄자의 0을 맞추지 않고 10부터 재었더니\n끝이 95였어요. 길이는 몇 cm일까요?", "길이는 몇 cm?",
                "하나 더 해 볼까요? 줄자의 0을 맞추지 않고 10 눈금부터 재었더니 끝이 95였어요. 길이는 몇 센티미터일까요?",
                f"95 − 10 = {g('85 cm')}", f"{g('85 cm')}", "10부터 95까지이니까 95에서 10을 빼면 85 센티미터예요. 처음부터 0에 맞추는 것이 좋아요.", qsize=52, asize=80, last=True)
        self.closing(f"줄자는 {b('0을 한쪽 끝에 맞추고')} 곧게 펴서 재요\n긴 길이는 몇 m 몇 cm로 나타내요",
                     next_preview="2학년 41화 · 길이의 합")
        self.wait(0.5)

    def look(self):
        self.section("줄자 살펴보기")
        tp = self.tape(95, 107)
        self.say("100 다음은?", "줄자에는 센티미터 눈금이 쭉 이어져 있어요. 100 다음에는 101, 102 … 이렇게 이어져요. 100 센티미터는 1 미터예요.")
        self.play(FadeIn(tp), run_time=0.8)
        ar = M(f"100 cm = {g('1 m')}", 56).move_to([tp.x(100), -1.0, 0])
        self.play(FadeIn(ar), Indicate(tp[2][5], color=RED), run_time=0.6)
        t = M("줄자는 휘어져서 둥근 것, 긴 것을 재기 좋아요", 46).move_to([0, -2.0, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def how(self):
        self.section("줄자로 재는 방법")
        steps = VGroup(M(f"① 줄자의 {b('0')}을 물건의 한쪽 끝에 맞춰요", 50),
                       M(f"② 줄자를 {b('곧게')} 펴요 (늘어지면 안 돼요)", 50),
                       M(f"③ 다른 쪽 끝의 {o('눈금')}을 읽어요", 50)).arrange(DOWN, buff=0.45, aligned_edge=LEFT).move_to([0, 0.5, 0])
        self.say("차례대로", "줄자로 잴 때는 먼저 0을 한쪽 끝에 맞추고, 줄자를 곧게 편 다음, 다른 쪽 끝의 눈금을 읽어요.")
        for s_ in steps:
            self.play(FadeIn(s_), run_time=0.5)
            self.wait(0.4)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def measure(self):
        self.section("교실 문의 폭 재기")
        tp = self.tape(80, 92, y=-0.2)
        door = Rectangle(width=tp.x(86) - tp.x(80) + 5.4, height=1.0, fill_color="#C9965F", fill_opacity=0.8, stroke_color=INK, stroke_width=3)
        door.align_to([tp.x(86), 0, 0], RIGHT).set_y(1.1)
        self.say("문의 폭", "교실 문의 폭을 줄자로 재었어요. 문의 다른 쪽 끝이 86 눈금에 있어요.")
        self.play(FadeIn(door), FadeIn(tp), run_time=0.7)
        ln = Line([tp.x(86), 1.7, 0], [tp.x(86), 0.2, 0], color=GREEN, stroke_width=5)
        self.play(Create(ln), run_time=0.4)
        t = M(f"문의 폭: {g('86 cm')}", 58).move_to([0, -1.6, 0])
        self.say("86 cm", "문의 폭은 86 센티미터예요. 1 미터보다 조금 짧아요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
