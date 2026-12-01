"""「수학 원리 돋보기」 2학년 34화 — 4단과 8단 (2-2 2단원 곱셈구구 5차시, 화 코드 2-2-2-d)

자동차 바퀴 4개 → 4단 → 문어 다리 8개 → 8단
→ 8단은 4단의 2배(4 × 3 = 12, 8 × 3 = 24) → 4단은 2단의 2배 / 해 볼까요 2문제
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


class G2Ep34(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 34
    EP_TITLE = "4단과 8단"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.dan(4, BLUE, "자동차 한 대의 바퀴는 4개예요. 4대면 4 곱하기 4는 16.", "4단은 4, 8, 12, 16, 20, 24, 28, 32, 36. 4씩 커져요.")
        self.dan(8, ORANGE, "문어 한 마리의 다리는 8개예요. 3마리면 8 곱하기 3은 24.", "8단은 8, 16, 24, 32, 40, 48, 56, 64, 72. 8씩 커져요.", k=3)
        self.double()
        self.qa("해 볼까요?", "4 × 6 = ?   8 × 6 = ?", "4 × 6, 8 × 6", "해 볼까요? 4 곱하기 6과 8 곱하기 6은 각각 얼마일까요?",
                f"4 × 6 = {g('24')} → 8 × 6 = 24 + 24 = {g('48')}", f"{g('24')}, {g('48')}", "4 곱하기 6은 24. 8단은 4단의 2배이니까 24를 두 번 더한 48이에요.", qsize=90, asize=56)
        self.qa("해 볼까요? 2", "의자 한 개의 다리는 4개예요.\n의자 7개의 다리는 모두 몇 개일까요?", "다리는 모두 몇 개?",
                "하나 더 해 볼까요? 의자 한 개의 다리는 4개예요. 의자 7개의 다리는 모두 몇 개일까요?",
                f"4 × 7 = {g('28')}", f"{g('28')}개", "4개씩 7묶음, 4 곱하기 7은 28이에요.", qsize=58, asize=80, last=True)
        self.closing(f"4단은 4씩, 8단은 8씩 커져요\n8단의 곱은 4단의 곱의 {b('2배')}예요",
                     next_preview="2학년 35화 · 7단")
        self.wait(0.5)

    def dan(self, n, col, n1, n2, k=4):
        self.section(f"{n}단")
        gs = groups(n, k, col, 0.17).move_to([0, 1.7, 0])
        self.say(f"{n}개씩", n1)
        self.play(FadeIn(gs, lag_ratio=0.2), run_time=0.7)
        rows = table_rows(n, 9, 40, col).scale(0.9)
        rows.arrange_in_grid(rows=3, buff=(0.8, 0.15), flow_order="dr").move_to([0, -0.2, 0])
        self.say(f"{n}씩 커져요", n2)
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.12), run_time=1.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def double(self):
        self.section("8단은 4단의 2배")
        t1 = M(f"4 × 3 = 12  →  8 × 3 = 12 + 12 = {g('24')}", 58).move_to([0, 1.4, 0])
        t2 = M(f"2 × 3 = 6  →  4 × 3 = 6 + 6 = {b('12')}", 58).move_to([0, 0.3, 0])
        self.say("2배씩", "4씩 묶음을 두 개 합치면 8씩 묶음이 돼요. 그래서 8단의 곱은 4단의 곱의 2배예요. 같은 방법으로 4단의 곱은 2단의 곱의 2배예요.")
        self.play(FadeIn(t1), run_time=0.6)
        self.play(FadeIn(t2), run_time=0.6)
        t3 = M(f"2단 → {b('×2')} → 4단 → {b('×2')} → 8단", 56).move_to([0, -1.0, 0])
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
