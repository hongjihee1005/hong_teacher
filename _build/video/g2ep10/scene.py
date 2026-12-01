"""「수학 원리 돋보기」 2학년 10화 — (두 자리 수) + (두 자리 수) (2-1 3단원 덧셈과 뺄셈 3~5차시, 화 코드 2-1-3-b)

26 + 17: 수 모형(낱개 13개 → 받아올림) · 17을 10과 7로 가르기 · 26을 30으로 만들기 → 세로셈(일의 자리 받아올림)
→ 십의 자리에서 받아올림(63 + 82 = 145) → 두 번 받아올림(58 + 67) / 해 볼까요 2문제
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


class G2Ep10(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 10
    EP_TITLE = "(두 자리 수) + (두 자리 수)"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.ways()
        self.column()
        self.tens_carry()
        self.double()
        self.qa("해 볼까요?", "48 + 35 = ?", "48 + 35는?", "해 볼까요? 48 더하기 35는 얼마일까요?",
                f"일 8 + 5 = 13 → 받아올림 → {g('83')}", f"{g('83')}", "일의 자리 8 더하기 5는 13. 3을 쓰고 1을 받아올려요. 십의 자리는 1과 4와 3을 더해 8. 답은 83이에요.", qsize=110)
        self.qa("해 볼까요? 2", "76 + 58 = ?", "76 + 58은?", "하나 더 해 볼까요? 76 더하기 58은 얼마일까요?",
                f"일 6 + 8 = 14, 십 1 + 7 + 5 = 13 → {g('134')}", f"{g('134')}",
                "일의 자리 6 더하기 8은 14, 4를 쓰고 1을 받아올려요. 십의 자리는 1 더하기 7 더하기 5는 13. 백의 자리로 1을 받아올려 134예요.", qsize=110, asize=54, last=True)
        self.closing(f"일의 자리부터 더하고, 10이 넘으면 {b('윗자리로 받아올려요')}\n받아올린 수를 잊지 말고 더해요",
                     next_preview="2학년 11화 · (두 자리 수) − (한 자리 수), 받아내림")
        self.wait(0.5)

    def model(self):
        self.section("수 모형으로")
        a = tens_ones(2, 6, h=1.7).move_to([-3.0, 1.1, 0])
        c = tens_ones(1, 7, h=1.7).move_to([2.6, 1.1, 0])
        la = T("26", 56, INK).next_to(a, DOWN, buff=0.2)
        lc = T("17", 56, INK).next_to(c, DOWN, buff=0.2)
        self.say("26 + 17", "캔 26개와 17개를 모았어요. 모두 몇 개일까요? 26 더하기 17을 수 모형으로 알아봐요.")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        t1 = M(f"낱개 6 + 7 = {o('13')} → 십 모형 1개 + 낱개 3개", 50).move_to([0, -1.0, 0])
        self.say("낱개가 13개", "낱개끼리 6 더하기 7은 13. 낱개 10개를 십 모형 1개로 바꾸면 낱개 3개가 남아요.")
        self.play(Indicate(a[1], color=ORANGE), Indicate(c[1], color=ORANGE), FadeIn(t1), run_time=0.8)
        t2 = M(f"십 모형 2 + 1 + 1 = {b('4')} → {g('43')}", 56).move_to([0, -1.9, 0])
        self.say(f"{g('43')}", "십 모형은 2개와 1개, 그리고 바꾼 1개를 더해 4개. 모두 43이에요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def ways(self):
        self.section("여러 가지 방법")
        t1 = M(f"① 17을 10과 7로: 26 + 10 = 36, 36 + 7 = {g('43')}", 50).move_to([0, 1.5, 0])
        t2 = M(f"② 26을 30으로: 26 + 4 = 30, 30 + 13 = {g('43')}", 50).move_to([0, 0.4, 0])
        t3 = M(f"③ 십끼리·일끼리: 20 + 10 = 30, 6 + 7 = 13 → {g('43')}", 50).move_to([0, -0.7, 0])
        self.say("내가 편한 방법으로", "다른 방법으로도 계산할 수 있어요. 17을 10과 7로 갈라 차례로 더하거나, 17에서 4를 먼저 더해 30을 만들거나, 십끼리 일끼리 더할 수도 있어요.")
        for t in (t1, t2, t3):
            self.play(FadeIn(t), run_time=0.6)
            self.wait(0.6)
        t4 = M("어떤 방법이 편한지 친구와 이야기해요", 46).move_to([0, -1.7, 0])
        self.play(FadeIn(t4), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로로 계산하기")
        v = vcalc(26, 17, 43, carry=True).move_to([-2.6, 0.4, 0])
        self.say("일의 자리부터", "세로로 계산해 볼까요? 일의 자리 6 더하기 7은 13. 3을 쓰고 10은 십의 자리로 받아올려 작게 1을 써요.")
        self.play(FadeIn(v[0]), Create(v[1]), run_time=0.7)
        self.play(FadeIn(v[2][2]), FadeIn(v[3]), run_time=0.7)
        note = M(f"십의 자리\n1 + 2 + 1 = {g('4')}", 56).move_to([3.0, 0.5, 0])
        self.say("받아올린 1까지 더해요", "십의 자리는 받아올린 1과 2와 1을 더해 4. 답은 43이에요.")
        self.play(FadeIn(v[2][1]), FadeIn(note), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def tens_carry(self):
        self.section("십의 자리에서 받아올림")
        t0 = M("63 + 82", 90).move_to([-3.2, 1.3, 0])
        self.say("63 + 82", "63 더하기 82를 해 볼까요? 일의 자리 3 더하기 2는 5예요.")
        self.play(FadeIn(t0), run_time=0.5)
        t1 = M(f"일: 3 + 2 = {o('5')}", 56).move_to([2.6, 1.6, 0])
        t2 = M(f"십: 6 + 8 = {b('14')}", 56).move_to([2.6, 0.6, 0])
        self.play(FadeIn(t1), run_time=0.5)
        self.say("십의 자리가 14", "십의 자리 6 더하기 8은 14. 10이 14개이면 140이에요. 백의 자리로 1을 받아올려요.")
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M(f"140 + 5 = {g('145')}", 72).move_to([0, -0.9, 0])
        self.say(f"{g('145')}", "140과 5를 더해 145. 두 자리 수끼리 더했는데 세 자리 수가 되었어요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def double(self):
        self.section("두 번 받아올림")
        t0 = M("58 + 67", 90).move_to([0, 1.7, 0])
        t1 = M(f"일: 8 + 7 = 15 → {o('5')} 쓰고 1 올림", 54).move_to([0, 0.6, 0])
        t2 = M(f"십: 1 + 5 + 6 = 12 → {b('2')} 쓰고 1 올림", 54).move_to([0, -0.3, 0])
        t3 = M(f"백: {g('1')} → {g('125')}", 64).move_to([0, -1.3, 0])
        self.say("58 + 67", "58 더하기 67은 받아올림이 두 번 있어요. 일의 자리 8 더하기 7은 15, 5를 쓰고 1을 올려요.")
        self.play(FadeIn(t0), FadeIn(t1), run_time=0.7)
        self.say("또 받아올려요", "십의 자리는 1 더하기 5 더하기 6은 12, 2를 쓰고 백의 자리로 1을 올려요. 답은 125예요.")
        self.play(FadeIn(t2), run_time=0.6)
        self.play(FadeIn(t3), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
