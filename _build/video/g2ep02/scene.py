"""「수학 원리 돋보기」 2학년 2화 — 몇백 (2-1 1단원 세 자리 수 3차시, 화 코드 2-1-1-b)

100이 2개 → 200(이백), 3개 → 300(삼백) … → 몇백 쓰고 읽기(100~900)
→ 여러 가지 방법으로 몇백 나타내기(100원짜리 동전, 10이 30개) / 해 볼까요 2문제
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
                    tens_ones, unit1)


def coin(v=100, r=0.5):
    c = Circle(radius=r, fill_color="#C9CED6", fill_opacity=1, stroke_color=INK, stroke_width=3)
    return VGroup(c, T(str(v), int(r * 56), INK).move_to(c))


NAMES = ["백", "이백", "삼백", "사백", "오백", "육백", "칠백", "팔백", "구백"]


class G2Ep02(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 2
    EP_TITLE = "몇백"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.count_flats()
        self.table()
        self.ways()
        self.qa("해 볼까요?", "백 모형이 몇 개일까요? 쓰고 읽어 보세요", "백 모형 5개는?",
                "해 볼까요? 백 모형이 5개 있어요. 얼마인지 쓰고 읽어 보세요.",
                f"100이 5개 → {g('500')} (오백)", f"{g('500')}, 오백", "100이 5개면 500이에요. 오백이라고 읽어요.",
                qsize=54, qy=-0.2, ay=-1.3, pic=VGroup(*[flat100(GREEN, 1.1) for _ in range(5)]).arrange(RIGHT, buff=0.2).move_to([0, 1.5, 0]))
        self.qa("해 볼까요? 2", f"700은 100이 {o('□')}개\n700은 10이 {o('□')}개", "□에 알맞은 수는?",
                "하나 더 해 볼까요? 700은 100이 몇 개일까요? 또 10이 몇 개일까요?",
                f"100이 {g('7')}개 · 10이 {g('70')}개", f"{g('7')}개, {g('70')}개",
                "700은 100이 7개예요. 100은 10이 10개이니까, 700은 10이 70개예요.", qsize=72, last=True)
        self.closing(f"100이 3개면 {g('300')}, 삼백이라고 읽어요\n100이 몇 개인지 세면 몇백을 알 수 있어요",
                     next_preview="2학년 3화 · 세 자리 수와 자릿값")
        self.wait(0.5)

    def count_flats(self):
        self.section("100이 몇 개")
        fl = VGroup(*[flat100(GREEN, 1.3) for _ in range(3)]).arrange(RIGHT, buff=0.3).move_to([0, 1.1, 0])
        self.say("백 모형 2개", "백 모형이 2개 있어요. 100이 2개예요.")
        self.play(FadeIn(fl[0]), FadeIn(fl[1]), run_time=0.6)
        t1 = M(f"100이 2개 → {g('200')} (이백)", 58).move_to([0, -0.7, 0])
        self.say(f"{g('200')}, 이백", "100이 2개면 200이라 쓰고 이백이라고 읽어요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.wait(0.8)
        t2 = M(f"100이 3개 → {g('300')} (삼백)", 58).move_to([0, -1.6, 0])
        self.say(f"{g('300')}, 삼백", "백 모형이 하나 더 있으면 100이 3개, 300이에요. 삼백이라고 읽어요.")
        self.play(FadeIn(fl[2], shift=LEFT * 0.3), FadeIn(t2), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("몇백 쓰고 읽기")
        rows = VGroup()
        for k in range(9):
            rows.add(VGroup(T(str((k + 1) * 100), 60, BLUE), T(NAMES[k], 44, INK)).arrange(DOWN, buff=0.15))
        rows.arrange_in_grid(rows=2, buff=(0.7, 0.45)).move_to([0, 0.6, 0])
        self.say("100부터 900까지", "100, 200, 300, 400, 500, 600, 700, 800, 900. 백, 이백, 삼백 … 구백이라고 읽어요.")
        self.play(LaggedStart(*[FadeIn(r, shift=UP * 0.2) for r in rows], lag_ratio=0.15), run_time=2.0)
        t = M(f"뒤의 {o('00')}은 그대로, 앞의 수만 바뀌어요", 50).move_to([0, -1.6, 0])
        self.say("앞의 수가 백 모형의 수", "앞의 숫자가 백 모형의 개수를 알려 줘요. 뒤의 0 두 개는 그대로예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ways(self):
        self.section("여러 가지로 몇백 나타내기")
        cs = VGroup(*[coin(100, 0.5) for _ in range(3)]).arrange(RIGHT, buff=0.2).move_to([-3.4, 1.3, 0])
        l1 = T("100원짜리 3개 = 300원", 38, INK).next_to(cs, DOWN, buff=0.3)
        self.say("100원짜리 동전 3개", "300을 여러 가지로 나타내 볼까요? 100원짜리 동전 3개는 300원이에요.")
        self.play(FadeIn(cs, lag_ratio=0.2), FadeIn(l1), run_time=0.8)
        st = VGroup(*[stick10(BLUE, 0.16, 1.3) for _ in range(30)]).arrange_in_grid(rows=2, buff=(0.06, 0.25)).move_to([3.2, 1.2, 0])
        l2 = T("10이 30개 = 300", 38, INK).next_to(st, DOWN, buff=0.3)
        self.say("10이 30개", "십 모형 30개도 300이에요. 10개씩 열 묶음이 100이니까, 30개는 100이 3개와 같아요.")
        self.play(FadeIn(st, lag_ratio=0.03), FadeIn(l2), run_time=1.2)
        t = M(f"200 + 100 = {g('300')}", 56).move_to([0, -1.5, 0])
        self.say("200과 100", "200과 100을 합해도 300이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
