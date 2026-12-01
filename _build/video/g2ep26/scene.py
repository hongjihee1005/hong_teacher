"""「수학 원리 돋보기」 2학년 26화 — 천은 어떤 수일까? (2-2 1단원 네 자리 수 2차시, 화 코드 2-2-1-a)

900보다 큰 수(900, 910 … 990) → 100이 10개면 1000 → 1000 쓰고 읽기(천)
→ 999보다 1 큰 수, 990보다 10 큰 수, 900보다 100 큰 수 → 여러 가지로 1000 나타내기 / 해 볼까요 2문제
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

CL = [PURPLE, GREEN, BLUE, ORANGE]
HEADS = ["천의 자리", "백의 자리", "십의 자리", "일의 자리"]


def coin(v, col="#C9CED6", r=0.42):
    c = Circle(radius=r, fill_color=col, fill_opacity=1, stroke_color=INK, stroke_width=3)
    return VGroup(c, T(str(v), int(r * 56), INK).move_to(c))


class G2Ep26(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 26
    EP_TITLE = "천은 어떤 수일까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.ten_flats()
        self.write_read()
        self.three_ways()
        self.money()
        self.qa("해 볼까요?", f"997, 998, 999, {o('□')}", "□에 알맞은 수는?", "해 볼까요? 997, 998, 999 다음에 오는 수는 무엇일까요?",
                f"999보다 1 큰 수 → {g('1000')} (천)", f"{g('1000')}", "999보다 1 큰 수는 1000이에요. 천이라고 읽어요.", qsize=96)
        self.qa("해 볼까요? 2", f"1000은 700보다 {o('□')} 큰 수예요", "700보다 얼마 큰 수?",
                "하나 더 해 볼까요? 1000은 700보다 얼마만큼 큰 수일까요?",
                f"800, 900, 1000 → {g('300')} 큰 수", f"{g('300')}", "700에서 100씩 세 번 뛰면 800, 900, 1000. 1000은 700보다 300 큰 수예요.", qsize=70, last=True)
        self.closing(f"100이 10개인 수를 {g('1000')}이라 쓰고 {g('천')}이라고 읽어요\n1000은 999보다 1 큰 수예요",
                     next_preview="2학년 27화 · 몇천")
        self.wait(0.5)

    def ten_flats(self):
        self.section("100이 10개면?")
        fl = VGroup(*[flat100(GREEN, 0.95) for _ in range(9)]).arrange(RIGHT, buff=0.1).move_to([-0.6, 1.3, 0])
        self.say("100이 9개", "백 모형이 9개 있어요. 900이에요. 백 모형을 하나 더 놓으면 어떻게 될까요?")
        self.play(FadeIn(fl, lag_ratio=0.08), run_time=1.0)
        one = flat100(RED, 0.95).next_to(fl, RIGHT, buff=0.1)
        self.play(FadeIn(one, shift=LEFT * 0.3), run_time=0.5)
        t = M(f"100이 {b('10개')} → {g('1000')}", 64).move_to([0, -0.2, 0])
        self.say(f"100이 10개면 {g('1000')}", "100이 10개가 되었어요. 100이 10개인 수를 1000이라고 해요.")
        self.play(FadeIn(t), run_time=0.5)
        cb = cube1000(1.3).move_to([0, -1.4, 0]).shift(LEFT * 2.6)
        t2 = M("천 모형 하나 = 백 모형 10개", 46).next_to(cb, RIGHT, buff=0.5)
        self.say("천 모형", "백 모형 10개를 쌓으면 이렇게 생긴 천 모형 하나가 돼요.")
        self.play(FadeIn(cb), FadeIn(t2), run_time=0.7)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def write_read(self):
        self.section("1000 쓰고 읽기")
        n = T("1000", 170, PURPLE).move_to([-2.6, 0.7, 0])
        r = M(f"쓰기: {g('1000')}\n읽기: {g('천')}", 64).move_to([3.4, 0.7, 0])
        self.say(f"1000, {g('천')}", "1000이라 쓰고 천이라고 읽어요. 0이 세 개 있어요.")
        self.play(FadeIn(n, scale=0.8), run_time=0.6)
        self.play(FadeIn(r), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three_ways(self):
        self.section("1000이 되는 여러 방법")
        t1 = M(f"999보다 {o('1')} 큰 수", 60).move_to([0, 1.6, 0])
        t2 = M(f"990보다 {b('10')} 큰 수", 60).move_to([0, 0.5, 0])
        t3 = M(f"900보다 {g('100')} 큰 수", 60).move_to([0, -0.6, 0])
        self.say("모두 1000", "999보다 1 큰 수, 990보다 10 큰 수, 900보다 100 큰 수는 모두 1000이에요.")
        for t in (t1, t2, t3):
            self.play(FadeIn(t), run_time=0.5)
            self.wait(0.3)
        t4 = M(f"→ {g('1000')}", 72).move_to([0, -1.7, 0])
        self.play(FadeIn(t4), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def money(self):
        self.section("돈으로 1000 나타내기")
        a = VGroup(*[coin(100) for _ in range(10)]).arrange_in_grid(rows=2, buff=0.12).move_to([-3.4, 1.0, 0])
        la = T("100원 10개", 38, INK).next_to(a, DOWN, buff=0.3)
        bill = VGroup(RoundedRectangle(width=2.6, height=1.3, corner_radius=0.12, fill_color="#B8D9B0", fill_opacity=1, stroke_color=INK, stroke_width=3),
                      T("1000원", 40, INK)).move_to([2.8, 1.0, 0])
        bill[1].move_to(bill[0])
        lb = T("천 원짜리 지폐 1장", 38, INK).next_to(bill, DOWN, buff=0.3)
        self.say("100원 10개는 1000원", "100원짜리 동전 10개는 1000원이에요. 천 원짜리 지폐 한 장과 같아요.")
        self.play(FadeIn(a, lag_ratio=0.06), FadeIn(la), run_time=1.0)
        self.play(FadeIn(bill), FadeIn(lb), run_time=0.6)
        t = M("500 + 500 = 1000 · 10이 100개도 1000", 48).move_to([0, -1.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)
