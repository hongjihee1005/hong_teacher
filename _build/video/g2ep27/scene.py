"""「수학 원리 돋보기」 2학년 27화 — 몇천 (2-2 1단원 네 자리 수 3차시, 화 코드 2-2-1-b)

1000이 2개 → 2000(이천), 3개 → 3000(삼천) … → 몇천 쓰고 읽기(1000~9000)
→ 여러 가지로 몇천 나타내기(천 원짜리, 100이 30개) / 해 볼까요 2문제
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


NAMES = ["천", "이천", "삼천", "사천", "오천", "육천", "칠천", "팔천", "구천"]


class G2Ep27(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 27
    EP_TITLE = "몇천"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.count()
        self.table()
        self.ways()
        self.qa("해 볼까요?", "천 모형이 몇 개일까요? 쓰고 읽어 보세요", "천 모형 6개는?",
                "해 볼까요? 천 모형이 6개 있어요. 얼마인지 쓰고 읽어 보세요.",
                f"1000이 6개 → {g('6000')} (육천)", f"{g('6000')}, 육천", "1000이 6개면 6000이에요. 육천이라고 읽어요.",
                qsize=54, qy=-0.2, ay=-1.3, pic=VGroup(*[cube1000(0.95) for _ in range(6)]).arrange(RIGHT, buff=0.35).move_to([0, 1.5, 0]))
        self.qa("해 볼까요? 2", f"4000은 1000이 {o('□')}개\n4000은 100이 {o('□')}개", "□에 알맞은 수는?",
                "하나 더 해 볼까요? 4000은 1000이 몇 개일까요? 또 100이 몇 개일까요?",
                f"1000이 {g('4')}개 · 100이 {g('40')}개", f"{g('4')}개, {g('40')}개",
                "4000은 1000이 4개예요. 1000은 100이 10개이니까, 4000은 100이 40개예요.", qsize=72, last=True)
        self.closing(f"1000이 3개면 {g('3000')}, 삼천이라고 읽어요\n1000이 몇 개인지 세면 몇천을 알 수 있어요",
                     next_preview="2학년 28화 · 네 자리 수와 자릿값")
        self.wait(0.5)

    def count(self):
        self.section("1000이 몇 개")
        cs = VGroup(*[cube1000(1.2) for _ in range(3)]).arrange(RIGHT, buff=0.45).move_to([0, 1.2, 0])
        self.say("천 모형 2개", "천 모형이 2개 있어요. 1000이 2개예요.")
        self.play(FadeIn(cs[0]), FadeIn(cs[1]), run_time=0.6)
        t1 = M(f"1000이 2개 → {g('2000')} (이천)", 58).move_to([0, -0.7, 0])
        self.say(f"{g('2000')}, 이천", "1000이 2개면 2000이라 쓰고 이천이라고 읽어요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.wait(0.6)
        t2 = M(f"1000이 3개 → {g('3000')} (삼천)", 58).move_to([0, -1.6, 0])
        self.say(f"{g('3000')}, 삼천", "천 모형이 하나 더 있으면 1000이 3개, 3000이에요. 삼천이라고 읽어요.")
        self.play(FadeIn(cs[2], shift=LEFT * 0.3), FadeIn(t2), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("몇천 쓰고 읽기")
        rows = VGroup()
        for k in range(9):
            rows.add(VGroup(T(str((k + 1) * 1000), 56, PURPLE), T(NAMES[k], 44, INK)).arrange(DOWN, buff=0.15))
        rows.arrange_in_grid(rows=2, buff=(0.6, 0.45)).move_to([0, 0.6, 0])
        self.say("1000부터 9000까지", "1000, 2000, 3000 … 9000. 천, 이천, 삼천 … 구천이라고 읽어요.")
        self.play(LaggedStart(*[FadeIn(r, shift=UP * 0.2) for r in rows], lag_ratio=0.15), run_time=2.0)
        t = M(f"뒤의 {o('000')}은 그대로, 앞의 수가 천 모형의 수", 48).move_to([0, -1.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ways(self):
        self.section("여러 가지로 몇천 나타내기")
        bills = VGroup()
        for _ in range(3):
            bl = VGroup(RoundedRectangle(width=1.9, height=0.95, corner_radius=0.1, fill_color="#B8D9B0", fill_opacity=1, stroke_color=INK, stroke_width=3), T("1000", 34, INK))
            bl[1].move_to(bl[0]); bills.add(bl)
        bills.arrange(DOWN, buff=0.12).move_to([-3.6, 0.9, 0])
        l1 = T("천 원짜리 3장 = 3000원", 36, INK).next_to(bills, DOWN, buff=0.25)
        self.say("천 원짜리 3장", "3000을 여러 가지로 나타내 볼까요? 천 원짜리 지폐 3장은 3000원이에요.")
        self.play(FadeIn(bills, lag_ratio=0.2), FadeIn(l1), run_time=0.8)
        fl = VGroup(*[flat100(GREEN, 0.42) for _ in range(30)]).arrange_in_grid(rows=3, buff=0.06).move_to([2.8, 1.0, 0])
        l2 = T("100이 30개 = 3000", 36, INK).next_to(fl, DOWN, buff=0.25)
        self.say("100이 30개", "백 모형 30개도 3000이에요. 백 모형 10개가 천 모형 하나이니까요.")
        self.play(FadeIn(fl, lag_ratio=0.02), FadeIn(l2), run_time=1.0)
        t = M(f"2000 + 1000 = {g('3000')}", 54).move_to([0, -1.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)
