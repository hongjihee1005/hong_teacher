"""「수학 원리 돋보기」 2학년 37화 — 1단과 0의 곱 (2-2 2단원 곱셈구구 8차시, 화 코드 2-2-2-g)

꽃병마다 꽃 1송이 → 1단(1 × □ = □) → 빈 접시(0 × □ = 0)
→ 고리 던지기 점수(□ × 0 = 0) → 0의 곱 정리 / 해 볼까요 2문제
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


class G2Ep37(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 37
    EP_TITLE = "1단과 0의 곱"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.one()
        self.zero_times()
        self.times_zero()
        self.ring()
        self.qa("해 볼까요?", "1 × 8 = ?   0 × 8 = ?   8 × 0 = ?", "□에 알맞은 수는?",
                "해 볼까요? 1 곱하기 8, 0 곱하기 8, 8 곱하기 0은 각각 얼마일까요?",
                f"{g('8')} · {g('0')} · {g('0')}", f"{g('8')}, {g('0')}, {g('0')}", "1씩 8묶음은 8, 0씩 8묶음은 0, 8씩 0묶음도 0이에요.", qsize=70, asize=80)
        self.qa("해 볼까요? 2", "고리 던지기에서 3점 칸에 2번, 0점 칸에 4번\n들어갔어요. 점수는 모두 몇 점일까요?", "점수는 모두 몇 점?",
                "하나 더 해 볼까요? 고리 던지기에서 3점 칸에 2번, 0점 칸에 4번 들어갔어요. 점수는 모두 몇 점일까요?",
                f"3 × 2 = 6, 0 × 4 = 0 → {g('6점')}", f"{g('6점')}", "3점이 2번이면 6점, 0점은 4번 들어가도 0점이에요. 모두 6점이에요.", qsize=48, asize=64, last=True)
        self.closing(f"1 × (어떤 수) = {b('어떤 수')}\n0 × (어떤 수) = {o('0')}, (어떤 수) × 0 = {o('0')}",
                     next_preview="2학년 38화 · 곱셈표와 바꾸어 곱하기")
        self.wait(0.5)

    def one(self):
        self.section("1단")
        vases = VGroup()
        for _ in range(5):
            v = poly([(-0.3, 0), (0.3, 0), (0.22, -0.7), (-0.22, -0.7)], BLUE, 0.6, 3)
            st = Line([0, 0, 0], [0, 0.6, 0], color=GREEN, stroke_width=4)
            fl = Circle(radius=0.16, fill_color=RED, fill_opacity=1, stroke_width=0).move_to([0, 0.7, 0])
            vases.add(VGroup(v, st, fl))
        vases.arrange(RIGHT, buff=0.6).move_to([0, 1.4, 0])
        self.say("꽃병 5개", "꽃병마다 꽃이 1송이씩 꽂혀 있어요. 꽃병이 5개면 꽃은 1 곱하기 5, 5송이예요.")
        self.play(FadeIn(vases, lag_ratio=0.15), run_time=0.9)
        t = M("1 × 1 = 1, 1 × 2 = 2, 1 × 3 = 3, … 1 × 9 = 9", 52).move_to([0, -0.3, 0])
        t2 = M(f"1과 어떤 수의 곱은 {b('어떤 수 그대로')}", 56).move_to([0, -1.3, 0])
        self.say("그대로예요", "1단은 1 곱하기 1은 1, 1 곱하기 2는 2 … 1과 어떤 수의 곱은 항상 그 수 그대로예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def zero_times(self):
        self.section("0 × (어떤 수)")
        plates = VGroup(*[Circle(radius=0.55, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3).stretch(0.5, 1) for _ in range(4)]).arrange(RIGHT, buff=0.5).move_to([0, 1.3, 0])
        self.say("빈 접시 4개", "접시 4개에 쿠키가 하나도 없어요. 0개씩 4접시, 0 곱하기 4는 얼마일까요?")
        self.play(FadeIn(plates, lag_ratio=0.15), run_time=0.7)
        t = M(f"0 × 4 = {o('0')}", 84).move_to([0, -0.4, 0])
        self.say(f"{o('0')}", "0을 4번 더해도 0이에요. 0 곱하기 4는 0이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def times_zero(self):
        self.section("(어떤 수) × 0")
        t1 = M("4개씩 0묶음은?", 64).move_to([0, 1.3, 0])
        t2 = M(f"4 × 0 = {o('0')}", 84).move_to([0, 0.0, 0])
        self.say("4개씩 0묶음", "4개씩 묶은 묶음이 하나도 없으면 어떨까요? 4개씩 0묶음은 아무것도 없으니 0이에요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M(f"0과 어떤 수의 곱, 어떤 수와 0의 곱은 항상 {o('0')}", 50).move_to([0, -1.3, 0])
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ring(self):
        self.section("고리 던지기 점수")
        pins = VGroup()
        for pt in (0, 1, 2, 3):
            pin = VGroup(Circle(radius=0.55, stroke_color=INK, stroke_width=4), T(f"{pt}점", 36, INK))
            pins.add(pin)
        pins.arrange(RIGHT, buff=0.9).move_to([0, 1.4, 0])
        cnt = ["4번", "1번", "0번", "2번"]
        labs = VGroup(*[T(c, 34, BLUE).next_to(pins[k], DOWN, buff=0.25) for k, c in enumerate(cnt)])
        self.say("들어간 횟수", "고리 던지기를 했어요. 0점 칸에 4번, 1점 칸에 1번, 2점 칸에 0번, 3점 칸에 2번 들어갔어요.")
        self.play(FadeIn(pins), FadeIn(labs), run_time=0.8)
        t = M(f"0 × 4 = 0 · 1 × 1 = 1 · 2 × 0 = 0 · 3 × 2 = 6 → {g('7점')}", 46).move_to([0, -0.8, 0])
        self.say("모두 7점", "0점이 4번이면 0점, 1점이 1번이면 1점, 2점이 0번이면 0점, 3점이 2번이면 6점. 모두 7점이에요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
