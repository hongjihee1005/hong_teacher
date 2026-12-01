"""「수학 원리 돋보기」 2학년 56화 — 덧셈표·곱셈표의 규칙 (2-2 6단원 규칙 찾기 5~7차시, 화 코드 2-2-6-c)

덧셈표(오른쪽으로 1씩, 아래로 1씩, ↘ 2씩, ↙ 같은 수) → 곱셈표(단마다 그 수만큼씩, 대각선으로 접으면 같은 수, 5단 끝자리 5·0)
→ 달력·승강기 단추 속 규칙 / 해 볼까요 2문제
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


class G2Ep56(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 56
    EP_TITLE = "덧셈표·곱셈표의 규칙"
    OUT_DIR = HERE

    def grid(self, op, n=6, cell=0.6, start=1):
        g_ = VGroup()
        for r in range(n + 1):
            for c in range(n + 1):
                hd = (r == 0 or c == 0)
                sq = Square(cell, fill_color=GREEN if hd else "#FFFFFF", fill_opacity=0.3 if hd else 1, stroke_color=INK, stroke_width=1.5).move_to([c * cell, -r * cell, 0])
                if r == 0 and c == 0:
                    t = T(op, 28, INK)
                elif r == 0:
                    t = T(str(c - 1 + start), 28, INK)
                elif c == 0:
                    t = T(str(r - 1 + start), 28, INK)
                else:
                    a_, b_ = r - 1 + start, c - 1 + start
                    t = T(str(a_ + b_ if op == "+" else a_ * b_), 26, INK)
                g_.add(VGroup(sq, t.move_to(sq)))
        g_.n = n
        return g_

    def at(self, g_, r, c):
        return g_[r * (g_.n + 1) + c]

    def construct(self):
        self.opening()
        self.addtab()
        self.multab()
        self.life()
        self.qa("해 볼까요?", "덧셈표에서 ↘ 방향으로 가면\n수가 몇씩 커질까요?", "몇씩 커질까요?",
                "해 볼까요? 덧셈표에서 오른쪽 아래로 비스듬히 가면 수가 몇씩 커질까요?",
                f"오른쪽 1 + 아래 1 → {g('2씩')}", f"{g('2씩')}", "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 1이 커지니까, 비스듬히 가면 2씩 커져요.", qsize=56)
        self.qa("해 볼까요? 2", "곱셈표에서 4단의 곱은\n몇씩 커질까요?", "4단은 몇씩?",
                "하나 더 해 볼까요? 곱셈표에서 4단의 곱은 몇씩 커질까요?",
                f"4, 8, 12, 16 … → {g('4씩')}", f"{g('4씩')}", "4단은 4, 8, 12, 16. 4씩 커져요. 단의 수만큼씩 커지는 규칙이에요.", qsize=60, last=True)
        self.closing(f"덧셈표는 {b('1씩')}, 곱셈표의 단은 {o('그 수만큼씩')} 커져요\n표와 생활 속에서 규칙을 찾아 말해요",
                     next_preview="3학년 수학 원리 돋보기")
        self.wait(0.5)

    def addtab(self):
        self.section("덧셈표의 규칙")
        g_ = self.grid("+", 6, 0.6, 1).move_to([-3.8, 0.3, 0])
        self.say("덧셈표", "세로줄의 수와 가로줄의 수를 더해 만든 덧셈표예요.")
        self.play(FadeIn(g_, lag_ratio=0.01), run_time=1.0)
        row = VGroup(*[self.at(g_, 1, c)[0] for c in range(1, 7)])
        diag = VGroup(*[self.at(g_, k, k)[0] for k in range(1, 7)])
        anti = VGroup(*[self.at(g_, k, 7 - k)[0] for k in range(1, 7)])
        t1 = M(f"→ 오른쪽으로 {b('1씩')} 커져요", 42).move_to([2.6, 1.6, 0])
        t2 = M(f"↘ 비스듬히 {o('2씩')} 커져요", 42).move_to([2.6, 0.6, 0])
        t3 = M(f"↙ 비스듬히 {g('같은 수')}", 42).move_to([2.6, -0.4, 0])
        self.say("오른쪽으로 1씩", "오른쪽으로 가면 1씩, 아래로 가도 1씩 커져요.")
        self.play(*[s_.animate.set_fill(BLUE, 0.4) for s_ in row], FadeIn(t1), run_time=0.7)
        self.say("비스듬히", "오른쪽 아래로 비스듬히 가면 2씩 커지고, 왼쪽 아래로 비스듬히 가면 모두 같은 수 7이에요.")
        self.play(*[s_.animate.set_fill(ORANGE, 0.5) for s_ in diag], FadeIn(t2), run_time=0.7)
        self.play(*[s_.animate.set_fill(GREEN, 0.5) for s_ in anti], FadeIn(t3), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def multab(self):
        self.section("곱셈표의 규칙")
        g_ = self.grid("×", 6, 0.6, 1).move_to([-3.8, 0.3, 0])
        self.say("곱셈표", "이번에는 곱셈표예요.")
        self.play(FadeIn(g_, lag_ratio=0.01), run_time=1.0)
        r3 = VGroup(*[self.at(g_, 3, c)[0] for c in range(1, 7)])
        t1 = M(f"3단: {o('3씩')} 커져요", 42).move_to([2.6, 1.6, 0])
        self.say("단마다", "3단의 곱은 3씩, 5단의 곱은 5씩 커져요. 단의 수만큼씩 커지는 규칙이에요.")
        self.play(*[s_.animate.set_fill(ORANGE, 0.5) for s_ in r3], FadeIn(t1), run_time=0.7)
        r5 = VGroup(*[self.at(g_, 5, c)[0] for c in range(1, 7)])
        t2 = M(f"5단: 끝자리 {b('5, 0')} 되풀이", 42).move_to([2.6, 0.6, 0])
        self.play(*[s_.animate.set_fill(BLUE, 0.4) for s_ in r5], FadeIn(t2), run_time=0.7)
        t3 = M(f"↘ 선으로 접으면 {g('같은 수')}끼리", 42).move_to([2.6, -0.4, 0])
        self.say("접으면 같은 수", "1 곱하기 1부터 비스듬히 그은 선으로 접으면 같은 수끼리 만나요. 바꾸어 곱해도 곱이 같기 때문이에요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def life(self):
        self.section("생활 속 규칙")
        btns = VGroup()
        for r in range(4):
            for c in range(3):
                v = (3 - r) * 3 + c + 1
                b_ = VGroup(Circle(radius=0.32, fill_color="#E8EEF5", fill_opacity=1, stroke_color=INK, stroke_width=3), T(str(v), 30, INK))
                b_[1].move_to(b_[0])
                btns.add(b_.move_to([c * 0.85, -r * 0.85, 0]))
        btns.move_to([-3.6, 0.6, 0])
        self.say("승강기 단추", "승강기 단추를 볼까요? 위로 갈수록 3씩, 오른쪽으로 갈수록 1씩 커져요.")
        self.play(FadeIn(btns, lag_ratio=0.05), run_time=0.8)
        t = M(f"위로 {o('3씩')}, 오른쪽으로 {b('1씩')}\n달력은 아래로 {g('7씩')}", 50).move_to([2.6, 0.6, 0])
        self.say("달력도", "달력에서는 아래로 한 칸 가면 7씩 커져요. 1주일이 7일이기 때문이에요. 우리 주변에서 규칙을 더 찾아보세요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)
