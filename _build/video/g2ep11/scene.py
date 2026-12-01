"""「수학 원리 돋보기」 2학년 11화 — (두 자리 수) − (한 자리 수), 받아내림 (2-1 3단원 덧셈과 뺄셈 6차시, 화 코드 2-1-3-c)

32 − 5: 낱개가 모자라요 → 십 모형 1개를 낱개 10개로 바꾸기(받아내림) → 5를 2와 3으로 갈라 빼기
→ 수직선에서 거꾸로 → 세로셈과 받아내림 표시 / 해 볼까요 2문제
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


class G2Ep11(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 11
    EP_TITLE = "(두 자리 수) − (한 자리 수), 받아내림"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.split()
        self.line()
        self.column()
        self.qa("해 볼까요?", "41 − 6 = ?", "41 − 6은?", "해 볼까요? 41 빼기 6은 얼마일까요?",
                f"11 − 6 = 5, 십의 자리 3 → {g('35')}", f"{g('35')}", "1에서 6을 뺄 수 없어서 10을 받아내려요. 11 빼기 6은 5, 십의 자리는 3이 남아 35예요.", qsize=110)
        self.qa("해 볼까요? 2", "색종이 53장 중에서 8장을 썼어요.\n남은 색종이는 몇 장일까요?", "남은 색종이는?",
                "하나 더 해 볼까요? 색종이 53장 중에서 8장을 썼어요. 남은 색종이는 몇 장일까요?",
                f"53 − 8 = {g('45')}", f"{g('45')}장", "53 빼기 8. 3에서 8을 뺄 수 없으니 10을 받아내려 13 빼기 8은 5, 십의 자리는 4. 45장이 남았어요.",
                qsize=56, asize=80, last=True)
        self.closing(f"일의 자리끼리 뺄 수 없으면 십의 자리에서 {b('10을 받아내려요')}\n32 − 5 = 27",
                     next_preview="2학년 12화 · (몇십) − (몇십몇)")
        self.wait(0.5)

    def model(self):
        self.section("수 모형으로")
        a = tens_ones(3, 2, h=1.8).move_to([0, 1.1, 0])
        la = T("32", 60, INK).next_to(a, LEFT, buff=0.5)
        self.say("32 − 5", "도토리 32개 중에서 5개를 다람쥐에게 주었어요. 남은 도토리는 몇 개일까요? 32 빼기 5를 수 모형으로 알아봐요.")
        self.play(FadeIn(a), FadeIn(la), run_time=0.7)
        t1 = M(f"낱개 2개에서 5개를 뺄 수 {o('없어요')}", 54).move_to([0, -1.0, 0])
        self.say("낱개가 모자라요", "낱개는 2개뿐이라서 5개를 뺄 수 없어요.")
        self.play(FadeIn(t1), Indicate(a[1], color=RED), run_time=0.7)
        self.wait(0.4)
        new = VGroup(*[unit1(BLUE, 0.3) for _ in range(10)]).arrange_in_grid(rows=2, buff=0.1).next_to(a[1], RIGHT, buff=0.3)
        self.say("십 모형 1개 → 낱개 10개", "그래서 십 모형 1개를 낱개 10개로 바꿔요. 이것을 받아내림이라고 해요. 이제 낱개가 12개예요.")
        self.play(FadeOut(a[0][2]), FadeIn(new), FadeOut(t1), run_time=0.9)
        ones = VGroup(*a[1], *new)
        cr = VGroup(*[Cross(ones[k], stroke_color=INK, stroke_width=5).scale(0.9) for k in range(7, 12)])
        self.play(LaggedStart(*[Create(c) for c in cr], lag_ratio=0.2), run_time=0.8)
        t2 = M(f"12 − 5 = {o('7')}, 십 모형 {b('2')}개 → {g('27')}", 56).move_to([0, -1.3, 0])
        self.say(f"{g('27')}", "낱개 12개에서 5개를 빼면 7개, 십 모형은 2개가 남아 27이에요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def split(self):
        self.section("5를 2와 3으로 갈라 빼기")
        t1 = M("32 − 5", 90).move_to([0, 1.6, 0])
        self.say("30을 만들어요", "다른 방법도 있어요. 32에서 2를 먼저 빼면 30이 돼요. 그래서 5를 2와 3으로 갈라요.")
        self.play(FadeIn(t1), run_time=0.5)
        l1 = Line([1.3, 1.15, 0], [0.8, 0.5, 0], color=INK, stroke_width=3)
        l2 = Line([1.3, 1.15, 0], [1.8, 0.5, 0], color=INK, stroke_width=3)
        self.play(Create(l1), Create(l2), FadeIn(T("2", 56, ORANGE).move_to([0.7, 0.15, 0])), FadeIn(T("3", 56, ORANGE).move_to([1.9, 0.15, 0])), run_time=0.7)
        t2 = M(f"32 − 2 = {b('30')},  30 − 3 = {g('27')}", 64).move_to([0, -1.2, 0])
        self.say("30에서 3을 빼요", "32 빼기 2는 30, 30 빼기 3은 27이에요.")
        self.play(FadeIn(t2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def line(self):
        self.section("수직선에서 거꾸로")
        nl = number_line(10, -5.0, 5.0, 0.6, 1, 30)
        for k, lab in enumerate(nl[2]):
            lab.become(T(str(25 + k), 32, SOFT).move_to(lab))
        self.say("32에서 5칸 거꾸로", "수직선에서 32부터 거꾸로 5칸 뛰어 볼까요? 31, 30, 29, 28, 27.")
        self.play(Create(nl[0]), FadeIn(nl[1]), FadeIn(nl[2]), run_time=0.7)
        from manim import ArcBetweenPoints
        for k in range(5):
            x0, x1 = nl.x(7 - k), nl.x(6 - k)
            self.play(Create(ArcBetweenPoints([x0, 0.7, 0], [x1, 0.7, 0], angle=1.5, color=ORANGE, stroke_width=5)), run_time=0.3)
        self.play(nl[2][2].animate.set_color(GREEN).scale(1.6), run_time=0.5)
        t = M(f"30을 지나면 십의 자리가 {b('3')}에서 {b('2')}로", 52).move_to([0, -1.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로로 계산하기")
        v = vcalc(32, 5, 27, op="−", borrow=True).move_to([-2.6, 0.2, 0])
        self.say("일의 자리부터", "세로로 계산해 볼까요? 일의 자리 2에서 5를 뺄 수 없어요. 십의 자리에서 10을 받아내려 3을 지우고 2라고 써요.")
        self.play(FadeIn(v[0]), Create(v[1]), run_time=0.7)
        self.play(FadeIn(v[3]), run_time=0.8)
        note = M(f"10 + 2 − 5 = {o('7')}\n십의 자리 {g('2')}", 54).move_to([3.0, 0.4, 0])
        self.say("12 빼기 5", "일의 자리는 10과 2를 더한 12에서 5를 빼 7. 십의 자리는 남은 2를 그대로 내려 써요. 답은 27이에요.")
        self.play(FadeIn(v[2][2]), FadeIn(note), run_time=0.7)
        self.play(FadeIn(v[2][1]), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
