"""「수학 원리 돋보기」 2학년 16화 — 모르는 수는 □로 (2-1 3단원 덧셈과 뺄셈 12차시, 화 코드 2-1-3-h)

구슬 이야기(몇 개 있었는데 5개 더 받아 12개) → □ + 5 = 12 → 그림으로 □ 구하기
→ 덧셈과 뺄셈의 관계로 □ 구하기(12 − 5) → 뺄셈식의 □(15 − □ = 9) / 해 볼까요 2문제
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


class G2Ep16(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 16
    EP_TITLE = "모르는 수는 □로"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.story()
        self.picture()
        self.relation()
        self.minus_box()
        self.qa("해 볼까요?", f"16 + {o('□')} = 40", "□는 얼마일까요?", "해 볼까요? 16 더하기 네모는 40. 네모는 얼마일까요?",
                f"40 − 16 = {g('24')}", f"□ = {g('24')}", "전체 40에서 아는 부분 16을 빼면 돼요. 40 빼기 16은 24예요.", qsize=110, asize=80)
        self.qa("해 볼까요? 2", f"어떤 수에서 18을 뺐더니 27이 되었어요.\n{o('□')} − 18 = 27", "어떤 수는?",
                "하나 더 해 볼까요? 어떤 수에서 18을 뺐더니 27이 되었어요. 어떤 수는 얼마일까요?",
                f"27 + 18 = {g('45')}", f"□ = {g('45')}", "남은 27과 뺀 18을 더하면 처음 수가 나와요. 27 더하기 18은 45예요.",
                qsize=60, asize=80, last=True)
        self.closing(f"모르는 수를 {o('□')}로 나타내 식을 세워요\n덧셈과 뺄셈의 관계를 이용하면 □를 구할 수 있어요",
                     next_preview="2학년 17화 · 맞대지 않고 길이를 비교하려면?")
        self.wait(0.5)

    def story(self):
        self.section("모르는 수를 □로")
        t1 = M("구슬이 몇 개 있었는데 5개를 더 받아\n모두 12개가 되었어요", 54).move_to([0, 1.4, 0])
        self.say("처음에 몇 개?", "구슬이 몇 개 있었는데 친구에게 5개를 더 받아 모두 12개가 되었어요. 처음에 몇 개 있었을까요?")
        self.play(FadeIn(t1), run_time=0.6)
        t2 = M(f"{o('□')} + 5 = 12", 96).move_to([0, -0.4, 0])
        self.say("모르는 수를 □로", "모르는 수를 네모로 나타내면 식을 세울 수 있어요. 네모 더하기 5는 12.")
        self.play(FadeIn(t2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def picture(self):
        self.section("그림으로 구하기")
        ds = VGroup(*[dot(BLUE if k < 7 else ORANGE, 0.28) for k in range(12)]).arrange(RIGHT, buff=0.22).move_to([0, 1.3, 0])
        self.say("12개를 그리고", "구슬 12개를 그려 볼까요? 그중 받은 5개를 표시해요.")
        self.play(FadeIn(ds, lag_ratio=0.05), run_time=0.8)
        from manim import Brace
        b1 = Brace(VGroup(*ds[7:]), DOWN, buff=0.15)
        l1 = T("받은 5개", 36, ORANGE).next_to(b1, DOWN, buff=0.1)
        b2 = Brace(VGroup(*ds[:7]), DOWN, buff=0.15)
        l2 = M(f"처음 {o('□')}개", 40).next_to(b2, DOWN, buff=0.1)
        self.play(FadeIn(b1), FadeIn(l1), run_time=0.5)
        self.say(f"□ = {g('7')}", "받은 5개를 빼고 남은 구슬을 세면 7개. 처음에 7개 있었어요.")
        self.play(FadeIn(b2), FadeIn(l2), run_time=0.5)
        t = M(f"□ = {g('7')}", 76).move_to([0, -1.5, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def relation(self):
        self.section("뺄셈으로 구하기")
        t1 = M(f"{o('□')} + 5 = 12", 80).move_to([0, 1.4, 0])
        t2 = M(f"12 − 5 = {o('□')}", 80).move_to([0, 0.1, 0])
        self.say("덧셈식을 뺄셈식으로", "그림을 그리지 않고도 구할 수 있어요. 지난 시간에 배운 것처럼 덧셈식을 뺄셈식으로 바꾸면, 12 빼기 5는 네모.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.6)
        t3 = M(f"□ = {g('7')}", 76).move_to([0, -1.2, 0])
        self.say("12 빼기 5", "12 빼기 5는 7, 네모는 7이에요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def minus_box(self):
        self.section("뺄셈식의 □")
        t1 = M(f"사탕 15개 중 몇 개를 먹었더니 9개 남았어요\n15 − {o('□')} = 9", 54).move_to([0, 1.3, 0])
        self.say("15 빼기 네모는 9", "사탕 15개 중에서 몇 개를 먹었더니 9개가 남았어요. 15 빼기 네모는 9.")
        self.play(FadeIn(t1), run_time=0.6)
        t2 = M(f"15 − 9 = {o('□')} → □ = {g('6')}", 72).move_to([0, -0.4, 0])
        self.say("15 빼기 9", "전체 15에서 남은 9를 빼면 먹은 사탕의 수가 나와요. 15 빼기 9는 6, 네모는 6이에요.")
        self.play(FadeIn(t2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
