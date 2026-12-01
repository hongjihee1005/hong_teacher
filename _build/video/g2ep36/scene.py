"""「수학 원리 돋보기」 2학년 36화 — 9단 (2-2 2단원 곱셈구구 7차시, 화 코드 2-2-2-f)

9씩 뛰어 세기로 9단 만들기 → 곱의 십의 자리는 1씩 커지고 일의 자리는 1씩 작아져요
→ 십의 자리와 일의 자리 숫자의 합은 9 → 9 × 4 = 10 × 4 − 4 / 해 볼까요 2문제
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


class G2Ep36(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 36
    EP_TITLE = "9단"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.section("9단 만들기")
        rows = table_rows(9, 9, 36, BLUE).move_to([-3.0, 0.15, 0])
        self.say("9씩 커져요", "9단은 9, 18, 27, 36, 45, 54, 63, 72, 81. 9씩 커져요.")
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in rows], lag_ratio=0.18), run_time=2.2)
        t = M(f"십의 자리 {b('1씩 커지고')}\n일의 자리 {o('1씩 작아져요')}", 50).move_to([3.4, 0.4, 0])
        self.say("규칙", "곱을 보면 십의 자리 숫자는 1씩 커지고, 일의 자리 숫자는 1씩 작아져요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
        self.sum9()
        self.ten_minus()
        self.qa("해 볼까요?", "9 × 6 = ?", "9 × 6은?", "해 볼까요? 9 곱하기 6은 얼마일까요?",
                f"10 × 6 − 6 = 60 − 6 = {g('54')}", f"{g('54')}", "9 곱하기 6은 10씩 6묶음에서 6을 뺀 것과 같아요. 60 빼기 6은 54예요. 5와 4를 더하면 9가 되지요.", qsize=110)
        self.qa("해 볼까요? 2", "한 줄에 9명씩 3줄로 섰어요.\n모두 몇 명일까요?", "모두 몇 명?",
                "하나 더 해 볼까요? 한 줄에 9명씩 3줄로 섰어요. 모두 몇 명일까요?",
                f"9 × 3 = {g('27')}", f"{g('27')}명", "9명씩 3줄, 9 곱하기 3은 27명이에요.", qsize=58, asize=80, last=True)
        self.closing(f"9단은 9씩 커져요: 9, 18, 27, 36, 45, 54, 63, 72, 81\n곱의 두 숫자를 더하면 {g('9')}가 돼요",
                     next_preview="2학년 37화 · 1단과 0의 곱")
        self.wait(0.5)

    def model(self):
        self.section("9개씩 묶음")
        gs = groups(9, 3, BLUE, 0.16).move_to([0, 1.3, 0])
        self.say("9개씩 3묶음", "구슬이 9개씩 3묶음 있어요. 9, 18, 27. 9 곱하기 3은 27이에요.")
        self.play(FadeIn(gs, lag_ratio=0.2), run_time=0.8)
        t = M(f"9 × 3 = {g('27')}", 76).move_to([0, -0.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def sum9(self):
        self.section("숫자를 더하면 9")
        items = [("18", "1 + 8"), ("27", "2 + 7"), ("36", "3 + 6"), ("45", "4 + 5"), ("54", "5 + 4"), ("63", "6 + 3"), ("72", "7 + 2"), ("81", "8 + 1")]
        cols = VGroup(*[VGroup(T(a, 52, BLUE), T(b_, 30, INK)).arrange(DOWN, buff=0.15) for a, b_ in items]).arrange(RIGHT, buff=0.45).move_to([0, 1.0, 0])
        self.say("두 숫자의 합", "9단의 곱에서 십의 자리 숫자와 일의 자리 숫자를 더해 볼까요? 1 더하기 8은 9, 2 더하기 7도 9. 모두 9가 돼요.")
        self.play(LaggedStart(*[FadeIn(c) for c in cols], lag_ratio=0.15), run_time=1.6)
        t = M(f"모두 {g('9')}", 72).move_to([0, -0.8, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ten_minus(self):
        self.section("10씩 묶고 빼기")
        rows = VGroup(*[VGroup(*[dot(BLUE if k < 9 else "#DDDDDD", 0.16) for k in range(10)]).arrange(RIGHT, buff=0.12) for _ in range(4)]).arrange(DOWN, buff=0.18).move_to([-3.2, 0.9, 0])
        self.say("10에서 하나 모자라요", "9는 10보다 1 작아요. 9씩 4줄은 10씩 4줄에서 한 줄에 1개씩, 4개를 뺀 것과 같아요.")
        self.play(FadeIn(rows), run_time=0.6)
        t = M(f"9 × 4 = 10 × 4 − 4\n= 40 − 4 = {g('36')}", 56).move_to([2.8, 0.9, 0])
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
