"""「수학 원리 돋보기」 2학년 5화 — 세 자리 수의 크기 비교 (2-1 1단원 세 자리 수 7차시, 화 코드 2-1-1-e)

수 모형으로 비교(백 모형이 많은 쪽) → 백의 자리부터 차례로 비교(백 같으면 십, 십 같으면 일)
→ 부등호로 나타내기 → 수학책과 익힘책 마지막 쪽수 비교 / 해 볼까요 2문제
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


class G2Ep05(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 5
    EP_TITLE = "세 자리 수의 크기 비교"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.with_blocks()
        self.order()
        self.sign()
        self.books()
        self.qa("해 볼까요?", f"472 {o('○')} 468", "○ 안에 알맞은 것은?",
                "해 볼까요? 472와 468 중 어느 수가 더 클까요? 동그라미 안에 알맞은 부등호를 넣어 보세요.",
                f"백 같고, 십 7과 6 → 472 {g('>')} 468", "472가 더 커요",
                "백의 자리는 4로 같아요. 십의 자리를 보면 7이 6보다 크니까 472가 더 커요.", qsize=96)
        self.qa("해 볼까요? 2", f"가장 큰 수는?  593 · 609 · 596", "가장 큰 수는?",
                "하나 더 해 볼까요? 593, 609, 596 중에서 가장 큰 수는 무엇일까요?",
                f"백의 자리 6 → {g('609')}", f"{g('609')}", "백의 자리를 먼저 봐요. 609만 백의 자리가 6이니까 가장 커요.",
                qsize=66, last=True)
        self.closing(f"세 자리 수는 {g('백의 자리')}부터 비교해요\n같으면 {b('십의 자리')}, 또 같으면 {o('일의 자리')}를 비교해요",
                     next_preview="2학년 6화 · 삼각형·사각형·원")
        self.wait(0.5)

    def with_blocks(self):
        self.section("수 모형으로 비교")
        a = blocks(2, 3, 5, 1.1).move_to([-3.4, 1.1, 0])
        c = blocks(3, 1, 2, 1.1).move_to([3.0, 1.1, 0])
        la = T("235", 60, INK).next_to(a, DOWN, buff=0.3)
        lc = T("312", 60, INK).next_to(c, DOWN, buff=0.3)
        self.say("235와 312", "235와 312 중에서 어느 수가 더 클까요? 수 모형으로 나타내 봐요.")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        self.play(Indicate(a[0], color=GREEN), Indicate(c[0], color=GREEN), run_time=0.8)
        t = M(f"백 모형이 더 많은 {g('312')}가 더 커요", 54).move_to([0, -1.6, 0])
        self.say("백 모형이 많은 쪽", "백 모형이 2개, 3개예요. 백 모형이 더 많은 312가 더 커요. 십 모형이나 일 모형은 보지 않아도 돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def order(self):
        self.section("백의 자리부터 차례로")
        rows = [("425", "461", 1, "백 4 = 4 → 십 2와 6"), ("738", "735", 2, "백·십 같음 → 일 8과 5")]
        y = 1.2
        for p, q, idx, why in rows:
            A = T(p, 80, INK).move_to([-3.6, y, 0])
            B = T(q, 80, INK).move_to([-0.6, y, 0])
            w = T(why, 38, SOFT).move_to([3.6, y, 0])
            self.play(FadeIn(A), FadeIn(B), run_time=0.5)
            for k in range(idx + 1):
                c = GREEN if k == 0 else (BLUE if k == 1 else ORANGE)
                self.play(A[k].animate.set_color(c), B[k].animate.set_color(c), run_time=0.35)
            self.play(FadeIn(w), run_time=0.4)
            y -= 1.6
        self.say("같으면 다음 자리로", "백의 자리가 같으면 십의 자리를 비교해요. 425와 461은 십의 자리 6이 더 커서 461이 커요. 738과 735는 일의 자리까지 가서 738이 커요.")
        self.wait(2.0)
        self.settle()
        clear_stage(self, 0.5)

    def sign(self):
        self.section("부등호로 나타내기")
        t1 = M(f"461 {g('>')} 425", 84).move_to([-3.3, 0.9, 0])
        t2 = M(f"425 {g('&lt;')} 461", 84).move_to([3.3, 0.9, 0])
        self.say("크다, 작다", "461은 425보다 크다. 425는 461보다 작다. 부등호의 벌어진 쪽이 큰 수를 향해요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M("461은 425보다 큽니다 · 425는 461보다 작습니다", 46).move_to([0, -0.8, 0])
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def books(self):
        self.section("마지막 쪽수 비교")
        b1 = VGroup(Rectangle(width=2.0, height=2.6, fill_color=BLUE, fill_opacity=0.8, stroke_color=INK, stroke_width=3), T("수학", 40, "#FFFFFF"))
        b2 = VGroup(Rectangle(width=2.0, height=2.6, fill_color=ORANGE, fill_opacity=0.8, stroke_color=INK, stroke_width=3), T("익힘", 40, "#FFFFFF"))
        for bk in (b1, b2):
            bk[1].move_to(bk[0])
        b1.move_to([-3.2, 1.0, 0]); b2.move_to([1.2, 1.0, 0])
        p1 = T("188쪽", 44, INK).next_to(b1, RIGHT, buff=0.25)
        p2 = T("184쪽", 44, INK).next_to(b2, RIGHT, buff=0.25)
        self.say("수학책과 익힘책", "수학책과 수학익힘책의 마지막 쪽수를 비교해 볼까요? 예를 들어 188쪽과 184쪽이라면?")
        self.play(FadeIn(b1), FadeIn(b2), FadeIn(p1), FadeIn(p2), run_time=0.8)
        t = M(f"백·십 같음, 일 8과 4 → {g('188')}쪽이 더 많아요", 52).move_to([0, -1.4, 0])
        self.say("일의 자리까지", "백의 자리도, 십의 자리도 같아요. 일의 자리 8이 4보다 크니까 188쪽인 책이 더 두꺼워요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
