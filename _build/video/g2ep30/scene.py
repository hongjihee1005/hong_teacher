"""「수학 원리 돋보기」 2학년 30화 — 네 자리 수의 크기 비교 (2-2 1단원 네 자리 수 7차시, 화 코드 2-2-1-e)

수 모형으로 비교(천 모형이 많은 쪽) → 천의 자리부터 차례로(같으면 백, 십, 일)
→ 자리 표로 비교 → 수 카드로 가장 큰 수·가장 작은 수 만들기 / 해 볼까요 2문제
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
HEADS = ["천", "백", "십", "일"]


class G2Ep30(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 30
    EP_TITLE = "네 자리 수의 크기 비교"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.table()
        self.cards()
        self.qa("해 볼까요?", f"4583 {o('○')} 4619", "○ 안에 알맞은 것은?",
                "해 볼까요? 4583과 4619 중에서 어느 수가 더 클까요? 동그라미 안에 알맞은 부등호를 넣어 보세요.",
                f"천 같고, 백 5와 6 → 4583 {g('&lt;')} 4619", "4619가 더 커요", "천의 자리는 4로 같아요. 백의 자리를 보면 6이 5보다 크니까 4619가 더 커요.", qsize=96)
        self.qa("해 볼까요? 2", "가장 큰 수는?  7098 · 7189 · 7180", "가장 큰 수는?",
                "하나 더 해 볼까요? 7098, 7189, 7180 중에서 가장 큰 수는 무엇일까요?",
                f"천 같음 → 백 1 → 십 8 → 일 9: {g('7189')}", f"{g('7189')}", "천의 자리는 모두 7. 백의 자리가 1인 두 수 중에서 십의 자리도 같으니 일의 자리를 봐요. 9가 큰 7189가 가장 커요.",
                qsize=62, asize=54, last=True)
        self.closing(f"네 자리 수는 {b('천의 자리')}부터 비교해요\n같으면 백, 십, 일의 자리를 차례로 비교해요",
                     next_preview="2학년 31화 · 2단")
        self.wait(0.5)

    def model(self):
        self.section("수 모형으로 비교")
        a = VGroup(VGroup(*[cube1000(0.8) for _ in range(2)]).arrange(RIGHT, buff=0.2), VGroup(*[flat100(GREEN, 0.6) for _ in range(5)]).arrange(RIGHT, buff=0.06)).arrange(RIGHT, buff=0.3, aligned_edge=DOWN).move_to([-3.2, 1.2, 0])
        c = VGroup(VGroup(*[cube1000(0.8) for _ in range(3)]).arrange(RIGHT, buff=0.2), VGroup(*[flat100(GREEN, 0.6) for _ in range(1)])).arrange(RIGHT, buff=0.3, aligned_edge=DOWN).move_to([3.2, 1.2, 0])
        la = T("2500", 56, INK).next_to(a, DOWN, buff=0.3)
        lc = T("3100", 56, INK).next_to(c, DOWN, buff=0.3)
        self.say("2500과 3100", "2500과 3100 중에서 어느 수가 더 클까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        self.play(Indicate(a[0], color=PURPLE), Indicate(c[0], color=PURPLE), run_time=0.8)
        t = M(f"천 모형이 더 많은 {g('3100')}이 더 커요", 54).move_to([0, -1.5, 0])
        self.say("천 모형이 많은 쪽", "천 모형이 2개와 3개. 백 모형은 2500이 더 많지만, 천 모형이 더 많은 3100이 더 커요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("자리 표로 비교")
        def row(num, y):
            g_ = place_table([int(c) for c in num], HEADS, CL, w=1.3, size=64).scale(0.85).move_to([-1.0, y, 0])
            return g_
        r1 = row("6347", 1.3)
        r2 = row("6392", -0.6)
        self.say("6347과 6392", "6347과 6392를 자리 표에 써서 비교해 볼까요?")
        self.play(FadeIn(r1), FadeIn(r2), run_time=0.7)
        marks = [(0, "같음", SOFT), (1, "같음", SOFT), (2, "4와 9", RED)]
        for k, txt, col in marks:
            m = T(txt, 32, col).move_to([r1[k].get_x(), 0.35, 0])
            self.play(Indicate(r1[k][3]), Indicate(r2[k][3]), FadeIn(m), run_time=0.5)
        t = M(f"십의 자리에서 결정 → {g('6392')}가 더 커요", 50).move_to([4.2, 0.4, 0])
        self.say("십의 자리에서", "천의 자리도, 백의 자리도 같아요. 십의 자리에서 9가 4보다 크니까 6392가 더 커요. 일의 자리는 볼 필요가 없어요.")
        self.play(FadeIn(t.scale(0.8)), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def cards(self):
        self.section("수 카드 놀이")
        cs = VGroup(*[VGroup(RoundedRectangle(width=1.1, height=1.5, corner_radius=0.12, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3),
                             T(str(d), 76, INK)) for d in (3, 8, 0, 5)])
        for c in cs:
            c[1].move_to(c[0])
        cs.arrange(RIGHT, buff=0.35).move_to([0, 1.3, 0])
        self.say("3, 8, 0, 5", "수 카드 3, 8, 0, 5를 한 번씩 써서 네 자리 수를 만들어 볼까요?")
        self.play(FadeIn(cs, lag_ratio=0.2), run_time=0.8)
        t1 = M(f"가장 큰 수: 큰 숫자부터 → {g('8530')}", 54).move_to([0, -0.4, 0])
        t2 = M(f"가장 작은 수: 0은 맨 앞에 못 와요 → {b('3058')}", 54).move_to([0, -1.4, 0])
        self.say("가장 큰 수, 가장 작은 수", "가장 큰 수는 큰 숫자부터 놓아 8530. 가장 작은 수는 0을 맨 앞에 놓을 수 없으니 3을 먼저 놓고 3058이에요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
