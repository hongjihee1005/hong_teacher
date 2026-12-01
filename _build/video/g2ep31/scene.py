"""「수학 원리 돋보기」 2학년 31화 — 2단 (2-2 2단원 곱셈구구 2차시, 화 코드 2-2-2-a)

과자 2개씩 묶음 → 2 × 1 ~ 2 × 9 만들기 → 2씩 뛰어 세기(수직선) → 곱하는 수가 1 커지면 곱은 2 커져요
→ 2단의 곱은 모두 짝수 → 생활 속 2단(양말·자전거 바퀴) / 해 볼까요 2문제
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


from conceptkit import table_rows


def groups(n, k, col, r=0.17, gap=0.35):
    return VGroup(*[dots(n, col, cols=min(n, 5), step=0.42, r=r) for _ in range(k)]).arrange(RIGHT, buff=gap)


class G2Ep31(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 31
    EP_TITLE = "2단"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.build()
        self.line()
        self.rule()
        self.life()
        self.qa("해 볼까요?", "2 × 7 = ?", "2 × 7은?", "해 볼까요? 2 곱하기 7은 얼마일까요?",
                f"2 × 6 = 12에 2를 더해 → {g('14')}", f"{g('14')}", "2 곱하기 6은 12, 곱하는 수가 1 커지면 2를 더하면 되니까 14예요.", qsize=110)
        self.qa("해 볼까요? 2", "양말 8켤레의 양말은 모두 몇 짝일까요?", "양말은 몇 짝?",
                "하나 더 해 볼까요? 양말 한 켤레는 2짝이에요. 양말 8켤레는 모두 몇 짝일까요?",
                f"2 × 8 = {g('16')}", f"{g('16')}짝", "2짝씩 8묶음이니까 2 곱하기 8, 16짝이에요.", qsize=60, asize=80, last=True)
        self.closing(f"2단은 2씩 커져요: 2, 4, 6, 8, 10, 12, 14, 16, 18\n2 × 5 = 10, 2 × 9 = 18",
                     next_preview="2학년 32화 · 5단")
        self.wait(0.5)

    def model(self):
        self.section("2개씩 묶음")
        gs = groups(2, 4, ORANGE, 0.24, 0.6).move_to([0, 1.4, 0])
        self.say("과자가 2개씩", "과자가 한 봉지에 2개씩 들어 있어요. 4봉지면 모두 몇 개일까요?")
        self.play(FadeIn(gs, lag_ratio=0.2), run_time=0.8)
        t = M(f"2씩 4묶음 → 2의 4배 → {b('2 × 4')} = {g('8')}", 60).move_to([0, -0.3, 0])
        self.say("2 곱하기 4는 8", "2씩 4묶음은 2의 4배, 곱셈식으로 2 곱하기 4는 8이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def build(self):
        self.section("2단 만들기")
        rows = table_rows(2, 9, 36, GREEN).move_to([-3.0, 0.15, 0])
        self.say("2 × 1부터", "봉지를 하나씩 늘려 볼까요? 2 곱하기 1은 2, 2 곱하기 2는 4, 2 곱하기 3은 6 … 2 곱하기 9는 18.")
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in rows], lag_ratio=0.2), run_time=2.2)
        plus = VGroup(*[T("+2", 30, ORANGE).move_to([rows[k].get_right()[0] + 0.6, (rows[k].get_y() + rows[k + 1].get_y()) / 2, 0]) for k in range(8)])
        t = M(f"봉지가 하나 늘 때마다\n{o('2개씩')} 늘어나요", 54).move_to([3.4, 0.4, 0])
        self.play(FadeIn(plus, lag_ratio=0.1), FadeIn(t), run_time=1.0)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def line(self):
        self.section("2씩 뛰어 세기")
        from conceptkit import jumps
        nl = number_line(18, -6.0, 6.0, 0.4, 2, 28)
        self.say("수직선에서", "수직선에서 2씩 뛰어 세어도 2단의 곱이 차례로 나와요.")
        self.play(Create(nl[0]), FadeIn(nl[1]), FadeIn(nl[2]), run_time=0.6)
        jumps(self, nl, 2, 9, BLUE, 0.25)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def rule(self):
        self.section("2단의 비밀")
        t1 = M(f"2, 4, 6, 8, {b('10')}, 12, 14, 16, 18", 64).move_to([0, 1.3, 0])
        t2 = M(f"일의 자리: {o('2, 4, 6, 8, 0')}이 되풀이 → 모두 {g('짝수')}", 52).move_to([0, 0.0, 0])
        self.say("짝수", "2단의 곱을 보면 일의 자리가 2, 4, 6, 8, 0으로 되풀이돼요. 모두 둘씩 짝을 지을 수 있는 짝수예요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M(f"2 × 5 = 10 → 2 × 6 = 10 + 2 = 12", 52).move_to([0, -1.2, 0])
        self.say("앞의 곱에 2를 더해요", "2 곱하기 6이 생각나지 않으면 2 곱하기 5인 10에 2를 더하면 돼요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def life(self):
        self.section("생활 속 2단")
        t1 = M(f"자전거 바퀴 2개 × 자전거 6대 = {g('12')}개", 54).move_to([0, 1.0, 0])
        t2 = M(f"젓가락 2짝 × 5벌 = {g('10')}짝", 54).move_to([0, -0.2, 0])
        self.say("2개씩 짝을 이루는 것", "짝을 이루는 것은 2단으로 셀 수 있어요. 자전거 6대의 바퀴는 2 곱하기 6, 12개. 젓가락 5벌은 2 곱하기 5, 10짝이에요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
