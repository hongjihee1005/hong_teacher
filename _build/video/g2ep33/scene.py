"""「수학 원리 돋보기」 2학년 33화 — 3단과 6단 (2-2 2단원 곱셈구구 4차시, 화 코드 2-2-2-c)

세발자전거 바퀴 3개 → 3단 만들기 → 6단 만들기(무당벌레 다리 6개)
→ 6단은 3단의 2배(3 × 4 = 12, 6 × 4 = 24) → 문제 해결 / 해 볼까요 2문제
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


class G2Ep33(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 33
    EP_TITLE = "3단과 6단"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.three()
        self.six()
        self.double()
        self.qa("해 볼까요?", "3 × 7 = ?   6 × 7 = ?", "3 × 7, 6 × 7", "해 볼까요? 3 곱하기 7과 6 곱하기 7은 각각 얼마일까요?",
                f"3 × 7 = {g('21')} → 6 × 7 = 21 + 21 = {g('42')}", f"{g('21')}, {g('42')}", "3 곱하기 7은 21. 6단은 3단의 2배이니까 21을 두 번 더한 42예요.", qsize=90, asize=56)
        self.qa("해 볼까요? 2", "한 상자에 달걀이 6개씩, 5상자에는\n모두 몇 개일까요?", "모두 몇 개?",
                "하나 더 해 볼까요? 한 상자에 달걀이 6개씩 있어요. 5상자에는 모두 몇 개일까요?",
                f"6 × 5 = {g('30')}", f"{g('30')}개", "6개씩 5상자, 6 곱하기 5는 30. 달걀은 30개예요.", qsize=58, asize=80, last=True)
        self.closing(f"3단은 3씩, 6단은 6씩 커져요\n6단의 곱은 3단의 곱의 {b('2배')}예요",
                     next_preview="2학년 34화 · 4단과 8단")
        self.wait(0.5)

    def three(self):
        self.section("3단")
        gs = groups(3, 4, BLUE, 0.2).move_to([0, 1.7, 0])
        self.say("세발자전거 4대", "세발자전거 한 대에는 바퀴가 3개 있어요. 4대면 3 곱하기 4는 12.")
        self.play(FadeIn(gs, lag_ratio=0.2), run_time=0.7)
        rows = table_rows(3, 9, 40, BLUE).scale(0.9).move_to([0, -0.4, 0])
        rows.arrange_in_grid(rows=3, buff=(0.8, 0.15), flow_order="dr").move_to([0, -0.2, 0])
        self.say("3씩 커져요", "3단은 3, 6, 9, 12, 15, 18, 21, 24, 27. 3씩 커져요.")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.12), run_time=1.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def six(self):
        self.section("6단")
        gs = groups(6, 3, GREEN, 0.18).move_to([0, 1.7, 0])
        self.say("무당벌레 다리", "무당벌레 한 마리의 다리는 6개예요. 3마리면 6 곱하기 3은 18.")
        self.play(FadeIn(gs, lag_ratio=0.2), run_time=0.7)
        rows = table_rows(6, 9, 40, GREEN).scale(0.9)
        rows.arrange_in_grid(rows=3, buff=(0.8, 0.15), flow_order="dr").move_to([0, -0.2, 0])
        self.say("6씩 커져요", "6단은 6, 12, 18, 24, 30, 36, 42, 48, 54. 6씩 커져요.")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.12), run_time=1.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def double(self):
        self.section("6단은 3단의 2배")
        a = groups(3, 4, BLUE, 0.18)
        c = groups(3, 4, BLUE, 0.18)
        ab = VGroup(a, c).arrange(DOWN, buff=0.35).move_to([-2.4, 1.0, 0])
        self.say("3씩 두 줄", "3씩 4묶음을 두 줄 놓으면 어떻게 될까요?")
        self.play(FadeIn(ab), run_time=0.6)
        boxes = VGroup(*[SurroundingRectangle(VGroup(a[k], c[k]), color=GREEN, buff=0.08, corner_radius=0.1) for k in range(4)])
        t = M(f"3 × 4 = 12\n6 × 4 = 12 + 12 = {g('24')}", 56).move_to([3.4, 1.0, 0])
        self.say("위아래를 합치면 6씩", "위아래를 합치면 6씩 4묶음이 돼요. 6 곱하기 4는 3 곱하기 4의 두 배, 12 더하기 12는 24예요.")
        self.play(Create(boxes), FadeIn(t), run_time=0.9)
        t2 = M(f"6단의 곱 = 3단의 곱 {b('× 2')}", 54).move_to([0, -1.4, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
