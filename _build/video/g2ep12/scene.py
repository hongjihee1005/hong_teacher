"""「수학 원리 돋보기」 2학년 12화 — (몇십) − (몇십몇) (2-1 3단원 덧셈과 뺄셈 7~8차시, 화 코드 2-1-3-d)

50 − 23: 수 모형(낱개가 0개 → 십 모형 하나를 낱개 10개로) · 23을 20과 3으로 갈라 빼기 · 50에서 3 뺀 뒤 20 빼기
→ 세로셈(0에서 뺄 수 없으면 받아내림) → 방법 골라 계산하기 / 해 볼까요 2문제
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


class G2Ep12(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 12
    EP_TITLE = "(몇십) − (몇십몇)"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.ways()
        self.column()
        self.qa("해 볼까요?", "60 − 34 = ?", "60 − 34는?", "해 볼까요? 60 빼기 34는 얼마일까요?",
                f"10 − 4 = 6, 십 5 − 3 = 2 → {g('26')}", f"{g('26')}", "0에서 4를 뺄 수 없어 10을 받아내려요. 10 빼기 4는 6, 십의 자리는 5 빼기 3은 2. 답은 26이에요.", qsize=110)
        self.qa("해 볼까요? 2", "구슬이 70개 있어요. 48개를 쓰면\n몇 개가 남을까요?", "몇 개가 남을까요?",
                "하나 더 해 볼까요? 구슬이 70개 있어요. 48개를 쓰면 몇 개가 남을까요?",
                f"70 − 48 = {g('22')}", f"{g('22')}개", "70 빼기 48. 70에서 40을 빼면 30, 30에서 8을 빼면 22예요. 22개가 남아요.",
                qsize=56, asize=80, last=True)
        self.closing(f"일의 자리가 0이면 십의 자리에서 {b('10을 받아내려')} 빼요\n50 − 23 = 27",
                     next_preview="2학년 13화 · (두 자리 수) − (두 자리 수)")
        self.wait(0.5)

    def model(self):
        self.section("수 모형으로")
        a = tens_ones(5, 0, h=1.8).move_to([-0.8, 1.1, 0])
        la = T("50", 60, INK).next_to(a, LEFT, buff=0.5)
        self.say("50 − 23", "색종이 50장 중에서 23장을 썼어요. 남은 색종이는 몇 장일까요? 50 빼기 23을 수 모형으로 알아봐요.")
        self.play(FadeIn(a), FadeIn(la), run_time=0.7)
        new = VGroup(*[unit1(BLUE, 0.3) for _ in range(10)]).arrange_in_grid(rows=2, buff=0.1).next_to(a[0], RIGHT, buff=0.4)
        self.say("낱개가 없어요", "낱개가 하나도 없어서 3을 뺄 수 없어요. 십 모형 1개를 낱개 10개로 바꿔요.")
        self.play(FadeOut(a[0][4]), FadeIn(new), run_time=0.9)
        cr1 = VGroup(*[Cross(new[k], stroke_color=INK, stroke_width=5).scale(0.9) for k in range(7, 10)])
        cr2 = VGroup(*[Cross(a[0][k], stroke_color=INK, stroke_width=6).scale(0.9) for k in (2, 3)])
        self.say("3개와 20을 빼요", "낱개 10개에서 3개를 빼고, 십 모형 4개에서 2개를 빼요.")
        self.play(LaggedStart(*[Create(c) for c in cr1], lag_ratio=0.2), run_time=0.6)
        self.play(LaggedStart(*[Create(c) for c in cr2], lag_ratio=0.3), run_time=0.6)
        t = M(f"십 모형 {b('2')}개, 낱개 {o('7')}개 → {g('27')}", 58).move_to([0, -1.3, 0])
        self.say(f"{g('27')}", "십 모형 2개와 낱개 7개가 남았어요. 27이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def ways(self):
        self.section("여러 가지 방법")
        t1 = M(f"① 23을 20과 3으로: 50 − 20 = 30, 30 − 3 = {g('27')}", 50).move_to([0, 1.5, 0])
        t2 = M(f"② 3을 먼저: 50 − 3 = 47, 47 − 20 = {g('27')}", 50).move_to([0, 0.4, 0])
        t3 = M(f"③ 거꾸로 세기: 50 → 40 → 30 → 29, 28, {g('27')}", 50).move_to([0, -0.7, 0])
        self.say("여러 방법 중에서 골라요", "23을 20과 3으로 갈라 차례로 빼거나, 3을 먼저 빼고 20을 빼거나, 10씩 거꾸로 센 다음 1씩 거꾸로 셀 수도 있어요.")
        for t in (t1, t2, t3):
            self.play(FadeIn(t), run_time=0.6)
            self.wait(0.6)
        t4 = M("나에게 편한 방법을 골라 친구에게 설명해요", 46).move_to([0, -1.7, 0])
        self.play(FadeIn(t4), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로로 계산하기")
        v = vcalc(50, 23, 27, op="−", borrow=True).move_to([-2.6, 0.2, 0])
        self.say("0에서 3을 뺄 수 없어요", "세로로 계산해 볼까요? 일의 자리 0에서 3을 뺄 수 없어요. 십의 자리에서 10을 받아내려 5를 지우고 4라고 써요.")
        self.play(FadeIn(v[0]), Create(v[1]), run_time=0.7)
        self.play(FadeIn(v[3]), run_time=0.8)
        note = M(f"일: 10 − 3 = {o('7')}\n십: 4 − 2 = {b('2')}", 56).move_to([3.0, 0.4, 0])
        self.say("10 빼기 3, 4 빼기 2", "일의 자리는 10 빼기 3은 7, 십의 자리는 4 빼기 2는 2. 답은 27이에요.")
        self.play(FadeIn(v[2][2]), FadeIn(note), run_time=0.7)
        self.play(FadeIn(v[2][1]), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
