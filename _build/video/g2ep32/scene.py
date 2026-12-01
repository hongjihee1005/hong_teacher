"""「수학 원리 돋보기」 2학년 32화 — 5단 (2-2 2단원 곱셈구구 3차시, 화 코드 2-2-2-b)

한 손 손가락 5개 → 5단 만들기 → 5씩 뛰어 세기 → 일의 자리가 5와 0이 번갈아
→ 5단은 2단을 이용해(5 × 4 = 5 × 2 + 5 × 2) → 시계 긴바늘과 5단 / 해 볼까요 2문제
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


class G2Ep32(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 32
    EP_TITLE = "5단"
    OUT_DIR = HERE

    def build_5(self, x=-3.0):
        rows = table_rows(5, 9, 36, GREEN).move_to([x, 0.15, 0])
        self.say("5단 만들기", "손이 하나씩 늘 때마다 손가락이 5개씩 늘어요. 5 곱하기 1은 5, 5 곱하기 2는 10, 5 곱하기 3은 15 … 5 곱하기 9는 45.")
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in rows], lag_ratio=0.18), run_time=2.2)
        return rows

    def construct(self):
        self.opening()
        self.model()
        self.section("5단 만들기")
        rows = self.build_5()
        t = M(f"하나 늘 때마다\n{o('5씩')} 커져요", 54).move_to([3.4, 0.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)
        self.pattern()
        self.clock_()
        self.qa("해 볼까요?", "5 × 8 = ?", "5 × 8은?", "해 볼까요? 5 곱하기 8은 얼마일까요?",
                f"5 × 7 = 35에 5를 더해 → {g('40')}", f"{g('40')}", "5 곱하기 7은 35, 5를 더하면 40이에요. 5씩 뛰어 세어도 40이에요.", qsize=110)
        self.qa("해 볼까요? 2", "한 접시에 붕어빵이 5개씩, 6접시에는\n모두 몇 개일까요?", "모두 몇 개?",
                "하나 더 해 볼까요? 한 접시에 붕어빵이 5개씩 있어요. 6접시에는 모두 몇 개일까요?",
                f"5 × 6 = {g('30')}", f"{g('30')}개", "5개씩 6접시이니까 5 곱하기 6, 30개예요.", qsize=58, asize=80, last=True)
        self.closing(f"5단은 5씩 커져요: 5, 10, 15, 20, 25, 30, 35, 40, 45\n곱의 일의 자리는 {o('5와 0')}이 번갈아 나와요",
                     next_preview="2학년 33화 · 3단과 6단")
        self.wait(0.5)

    def model(self):
        self.section("손가락 5개씩")
        hands = VGroup()
        for _ in range(3):
            palm = RoundedRectangle(width=0.9, height=0.8, corner_radius=0.25, fill_color="#F6D2B0", fill_opacity=1, stroke_color=INK, stroke_width=3)
            fs = VGroup(*[RoundedRectangle(width=0.16, height=0.55, corner_radius=0.08, fill_color="#F6D2B0", fill_opacity=1, stroke_color=INK, stroke_width=2) for _ in range(4)]).arrange(RIGHT, buff=0.04).next_to(palm, UP, buff=-0.05)
            th = RoundedRectangle(width=0.16, height=0.45, corner_radius=0.08, fill_color="#F6D2B0", fill_opacity=1, stroke_color=INK, stroke_width=2).rotate(0.8).next_to(palm, LEFT, buff=-0.08).shift(UP * 0.1)
            hands.add(VGroup(fs, th, palm))
        hands.arrange(RIGHT, buff=0.8).move_to([0, 1.3, 0])
        self.say("손 3개", "한 손에는 손가락이 5개 있어요. 손 3개의 손가락은 모두 몇 개일까요?")
        self.play(FadeIn(hands, lag_ratio=0.3), run_time=0.9)
        t = M(f"5씩 3묶음 → {b('5 × 3')} = {g('15')}", 62).move_to([0, -0.6, 0])
        self.say("5 곱하기 3은 15", "5씩 3묶음, 5 곱하기 3은 15예요. 5, 10, 15 하고 뛰어 세어도 돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def pattern(self):
        self.section("5단의 비밀")
        nums = VGroup(*[T(str(5 * k), 64, INK) for k in range(1, 10)]).arrange(RIGHT, buff=0.45).move_to([0, 1.2, 0])
        for nm in nums:
            nm[-1].set_color(ORANGE)
        self.say("5와 0", "5단의 곱을 늘어놓아 볼까요? 일의 자리가 5, 0, 5, 0으로 번갈아 나와요.")
        self.play(LaggedStart(*[FadeIn(x) for x in nums], lag_ratio=0.12), run_time=1.4)
        t = M(f"5 × 4 = 5 × 2 + 5 × 2 = 10 + 10 = {g('20')}", 54).move_to([0, -0.3, 0])
        self.say("2단으로 생각하기", "5 곱하기 4가 생각나지 않으면 5 곱하기 2를 두 번 더해도 돼요. 10 더하기 10은 20.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def clock_(self):
        self.section("시계와 5단")
        ck = clock(12, 0, 1.5, (-3.2, 0.6, 0))
        self.say("시계의 숫자", "시계의 긴바늘이 숫자 1을 가리키면 5분, 2를 가리키면 10분, 3이면 15분이에요. 5단과 같아요.")
        self.play(FadeIn(ck), run_time=0.6)
        t = M(f"숫자 1 → 5분\n숫자 3 → 15분\n숫자 6 → {g('30분')}", 54).move_to([2.8, 0.6, 0])
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
