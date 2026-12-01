"""「수학 원리 돋보기」 1학년 19화 — 어느 것이 더 넓을까? (1-1 4단원 비교하기 4차시, 화 코드 1-1-4-c)

눈으로 보기(스케치북 vs 공책) → 비슷하면 한쪽 끝을 맞추어 겹쳐 보기(남는 쪽이 더 넓다) → '더 넓다 / 더 좁다'
→ 세 개: 가장 넓다·가장 좁다 → 넓이 비교 놀이(손바닥으로 덮기) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Rectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW


def sheet(w, h, c, op=0.85):
    return Rectangle(width=w, height=h, fill_color=c, fill_opacity=op, stroke_color=INK, stroke_width=4)


class G1Ep19(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 19
    EP_TITLE = "어느 것이 더 넓을까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.eyes()
        self.overlap()
        self.three()
        self.game()
        self.practice()
        self.practice2()
        self.closing(f"넓이는 {b('한쪽 끝을 맞추어 겹쳐')} 남는 쪽을 봐요\n더 넓다 · 더 좁다 / 가장 넓다 · 가장 좁다",
                     next_preview="1학년 20화 · 어느 그릇에 더 많이 들어갈까?")
        self.wait(0.5)

    def eyes(self):
        self.section("눈으로 보기")
        a = sheet(4.4, 3.0, BLUE).move_to([-3.0, 0.5, 0])
        c = sheet(1.8, 1.3, ORANGE).move_to([3.0, 0.5, 0])
        l1 = T("스케치북", 40, INK).next_to(a, DOWN, buff=0.25)
        l2 = T("수첩", 40, INK).next_to(c, DOWN, buff=0.25)
        self.say("어느 것이 더 넓을까요?", "스케치북과 수첩이 있어요. 어느 것이 더 넓을까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(l1), FadeIn(l2), run_time=0.7)
        t = M(f"스케치북이 {b('더 넓어요')} · 수첩이 {o('더 좁아요')}", 52).move_to([0, -2.0, 0])
        self.say(f"{b('더 넓다')}, {o('더 좁다')}", "차이가 크면 눈으로 보아도 알 수 있어요. 스케치북이 더 넓고, 수첩이 더 좁아요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def overlap(self):
        self.section("겹쳐 보기")
        a = sheet(3.2, 2.6, GREEN).move_to([-3.2, 0.6, 0])
        c = sheet(2.8, 2.2, RED).move_to([2.8, 0.6, 0])
        self.say("비슷하면 헷갈려요", "이번에는 크기가 비슷한 초록 색종이와 빨간 색종이예요. 눈으로 보면 헷갈려요.")
        self.play(FadeIn(a), FadeIn(c), run_time=0.6)
        self.wait(0.6)
        self.say("한쪽 끝을 맞추어 겹쳐요", "이럴 때는 한쪽 모서리를 맞추어 겹쳐 봐요.")
        self.play(c.animate.move_to(a.get_corner(DOWN + LEFT), aligned_edge=DOWN + LEFT).set_fill(opacity=0.6), run_time=1.0)
        t = M(f"초록 색종이가 {b('남아요')} → 초록이 {b('더 넓어요')}", 52).move_to([2.4, -1.9, 0])
        self.say(f"남는 쪽이 {b('더 넓어요')}", "겹쳤더니 초록 색종이가 위와 옆으로 남아요. 남는 쪽이 더 넓어요. 초록이 더 넓고, 빨강이 더 좁아요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three(self):
        self.section("세 개 견주기")
        objs = VGroup(*[VGroup(sheet(w, h, c), T(n, 38, INK)).arrange(DOWN, buff=0.25) for w, h, c, n in
                        [(2.4, 1.8, YELLOW, "가"), (3.6, 2.6, BLUE, "나"), (1.4, 1.0, PURPLE, "다")]]).arrange(RIGHT, buff=1.0, aligned_edge=DOWN).move_to([0, 0.6, 0])
        self.say("세 개를 견주어요", "크기가 다른 종이 세 장을 견주어 볼까요?")
        self.play(FadeIn(objs, lag_ratio=0.2), run_time=0.8)
        t = M(f"나가 {b('가장 넓어요')} · 다가 {o('가장 좁아요')}", 54).move_to([0, -1.9, 0])
        self.say(f"{b('가장 넓다')}, {o('가장 좁다')}", "나가 가장 넓고, 다가 가장 좁아요.")
        self.play(Indicate(objs[1], color=BLUE), Indicate(objs[2], color=ORANGE), FadeIn(t), run_time=0.9)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("넓이 비교 놀이")
        rule = M(f"내 손바닥보다 {b('더 넓은 것')}을 찾아요!", 54).move_to([0, 1.9, 0])
        hand = sheet(1.4, 1.6, "#FFD9B5").move_to([-4.0, 0.0, 0])
        lh = T("손바닥", 34, INK).next_to(hand, DOWN, buff=0.2)
        items = VGroup(*[VGroup(sheet(w, h, c), T(n, 34, INK)).arrange(DOWN, buff=0.2) for w, h, c, n in
                         [(0.9, 0.9, GREEN, "지우개"), (2.4, 1.8, BLUE, "공책"), (3.2, 2.0, ORANGE, "책상 위")]]).arrange(RIGHT, buff=0.7, aligned_edge=DOWN).move_to([1.8, 0.0, 0])
        self.say("손바닥으로 덮어 보기", "넓이 비교 놀이예요. 손바닥을 물건 위에 대어 보고, 손바닥으로 다 덮이지 않는 넓은 것을 찾아요.")
        self.play(FadeIn(rule), FadeIn(hand), FadeIn(lh), FadeIn(items, lag_ratio=0.2), run_time=0.9)
        marks = VGroup(SurroundingRectangle(items[1], color=GREEN, buff=0.1), SurroundingRectangle(items[2], color=GREEN, buff=0.1))
        self.say("공책, 책상 위", "공책과 책상 위는 손바닥보다 넓어요. 지우개는 손바닥으로 다 덮이니까 더 좁아요.")
        self.play(Create(marks), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        a = sheet(3.0, 2.4, BLUE, 0.7).move_to([-1.0, 0.6, 0])
        c = sheet(2.0, 1.5, ORANGE, 0.85).move_to(a.get_corner(DOWN + LEFT), aligned_edge=DOWN + LEFT)
        q = M(f"한쪽 끝을 맞추어 겹쳤어요. 어느 것이 {o('더 좁을까요')}?", 52).move_to([0, -1.2, 0])
        self.say("어느 것이 더 좁을까요?", "해 볼까요? 파랑과 주황 종이를 한쪽 끝을 맞추어 겹쳤어요. 어느 것이 더 좁을까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        ans = M(f"파랑 안에 쏙 들어가는 {o('주황')}이 더 좁아요", 54).move_to([0, -2.1, 0])
        self.say(f"{o('주황')}", "주황 종이는 파랑 종이 안에 쏙 들어가요. 주황이 더 좁고 파랑이 더 넓어요.")
        self.play(FadeIn(ans), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"교실에서 {b('가장 넓은 것')}은 무엇일까요?\n칠판 · 책상 · 공책", 58).move_to([0, 1.0, 0])
        self.say("가장 넓은 것은?", "하나 더 해 볼까요? 칠판, 책상, 공책 가운데 가장 넓은 것은 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{g('칠판')}이 가장 넓고, 공책이 가장 좁아요", 56).move_to([0, -1.2, 0])
        self.say(f"{g('칠판')}", "칠판이 가장 넓어요. 공책이 가장 좁아요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
