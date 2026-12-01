"""「수학 원리 돋보기」 2학년 13화 — (두 자리 수) − (두 자리 수) 세로셈 (2-1 3단원 덧셈과 뺄셈 9차시, 화 코드 2-1-3-e)

52 − 27: 수 모형으로 받아내림 → 세로셈 순서(받아내림 표시 → 일의 자리 → 십의 자리)
→ 받아내림이 없는 경우와 비교(58 − 27) → 덧셈으로 확인하기 / 해 볼까요 2문제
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


from lowkit import vcalc


class G2Ep13(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 13
    EP_TITLE = "(두 자리 수) − (두 자리 수) 세로셈"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.column()
        self.compare()
        self.check()
        self.qa("해 볼까요?", "81 − 36 = ?", "81 − 36은?", "해 볼까요? 81 빼기 36은 얼마일까요?",
                f"11 − 6 = 5, 7 − 3 = 4 → {g('45')}", f"{g('45')}", "1에서 6을 뺄 수 없어 받아내려요. 11 빼기 6은 5, 십의 자리는 7 빼기 3은 4. 답은 45예요.", qsize=110)
        self.qa("해 볼까요? 2", "64 − 29 = ?\n덧셈으로 확인해 보세요", "64 − 29는?",
                "하나 더 해 볼까요? 64 빼기 29를 계산하고, 덧셈으로 맞는지 확인해 보세요.",
                f"64 − 29 = {g('35')} · 확인: 35 + 29 = 64", f"{g('35')}", "14 빼기 9는 5, 십의 자리 5 빼기 2는 3. 35예요. 35 더하기 29는 64이니까 맞게 계산했어요.",
                qsize=72, asize=56, last=True)
        self.closing(f"받아내림이 있으면 십의 자리 숫자를 {b('1 작게')} 고치고\n일의 자리에 {o('10을 더해')} 빼요",
                     next_preview="2학년 14화 · 세 수의 계산")
        self.wait(0.5)

    def model(self):
        self.section("수 모형으로")
        a = tens_ones(5, 2, h=1.8).move_to([-0.8, 1.1, 0])
        la = T("52", 60, INK).next_to(a, LEFT, buff=0.5)
        self.say("52 − 27", "52 빼기 27을 수 모형으로 먼저 생각해 봐요. 낱개 2개에서 7개를 뺄 수 없어요.")
        self.play(FadeIn(a), FadeIn(la), run_time=0.7)
        new = VGroup(*[unit1(BLUE, 0.3) for _ in range(10)]).arrange_in_grid(rows=2, buff=0.1).next_to(a[1], RIGHT, buff=0.3)
        self.say("십 모형 1개를 낱개 10개로", "십 모형 1개를 낱개 10개로 바꾸면 십 모형 4개, 낱개 12개가 돼요.")
        self.play(FadeOut(a[0][4]), FadeIn(new), run_time=0.9)
        t = M(f"낱개 12 − 7 = {o('5')}, 십 모형 4 − 2 = {b('2')} → {g('25')}", 54).move_to([0, -1.3, 0])
        self.say(f"{g('25')}", "낱개는 12 빼기 7은 5, 십 모형은 4 빼기 2는 2. 25예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로셈 순서")
        v = vcalc(52, 27, 25, op="−", borrow=True).move_to([-4.9, 0.2, 0])
        steps = VGroup(M(f"① 2에서 7을 뺄 수 없어요 → {b('받아내림')}", 44), M(f"② 십의 자리 5를 지우고 {b('4')}", 44),
                       M(f"③ 일: 12 − 7 = {o('5')}", 44), M(f"④ 십: 4 − 2 = {b('2')}", 44)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([0, 0.4, 0]).align_to([-2.9, 0, 0], LEFT)
        self.say("차례대로", "세로셈은 이 차례로 해요. 먼저 일의 자리끼리 뺄 수 있는지 살펴요. 뺄 수 없으면 십의 자리에서 10을 받아내려요.")
        self.play(FadeIn(v[0]), Create(v[1]), FadeIn(steps[0]), run_time=0.7)
        self.play(FadeIn(v[3]), FadeIn(steps[1]), run_time=0.7)
        self.say("일의 자리, 십의 자리", "일의 자리는 12 빼기 7은 5, 십의 자리는 4 빼기 2는 2. 답은 25예요.")
        self.play(FadeIn(v[2][2]), FadeIn(steps[2]), run_time=0.6)
        self.play(FadeIn(v[2][1]), FadeIn(steps[3]), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def compare(self):
        self.section("받아내림이 있을 때와 없을 때")
        v1 = vcalc(58, 27, 31, op="−").move_to([-3.2, 0.6, 0])
        v2 = vcalc(52, 27, 25, op="−", borrow=True).move_to([2.6, 0.6, 0])
        l1 = T("8에서 7을 뺄 수 있어요", 34, INK).next_to(v1, DOWN, buff=0.3)
        l2 = T("2에서 7을 뺄 수 없어요", 34, RED).next_to(v2, DOWN, buff=0.3)
        self.say("일의 자리를 먼저 보아요", "58 빼기 27은 일의 자리 8에서 7을 뺄 수 있어서 받아내림이 없어요. 52 빼기 27은 2에서 7을 뺄 수 없어서 받아내림이 있어요.")
        self.play(FadeIn(v1), FadeIn(l1), run_time=0.7)
        self.play(FadeIn(v2), FadeIn(l2), run_time=0.7)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def check(self):
        self.section("덧셈으로 확인하기")
        t1 = M(f"52 − 27 = {g('25')}", 76).move_to([0, 1.2, 0])
        t2 = M(f"확인: {g('25')} + 27 = 52 ✓".replace(" ✓", ""), 76).move_to([0, -0.1, 0])
        self.say("거꾸로 더해 보아요", "뺄셈을 맞게 했는지 덧셈으로 확인할 수 있어요. 답 25에 빼는 수 27을 더해 처음 수 52가 나오면 맞게 계산한 거예요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.6)
        t3 = M("(답) + (빼는 수) = (처음 수)", 54).move_to([0, -1.4, 0])
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
