"""「수학 원리 돋보기」 2학년 22화 — 무엇을 기준으로 나눌까? (2-1 5단원 분류하기 2~3차시, 화 코드 2-1-5-a)

방의 옷 정리 → 친구마다 다르게 분류(종류·색깔) → 분류 결과가 다른 까닭은 기준이 달라서
→ 학용품을 주어진 기준(색깔/쓰임)으로 분류 → 블록을 기준을 정해 분류(모양·색깔·구멍 수) / 해 볼까요 2문제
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


def shirt(col):
    return poly([(-0.5, 0.4), (-0.2, 0.55), (0.2, 0.55), (0.5, 0.4), (0.7, 0.1), (0.4, 0.0), (0.4, -0.55), (-0.4, -0.55), (-0.4, 0.0), (-0.7, 0.1)], col, 0.9, 3)


def pants(col):
    return poly([(-0.4, 0.5), (0.4, 0.5), (0.45, -0.55), (0.1, -0.55), (0.0, 0.0), (-0.1, -0.55), (-0.45, -0.55)], col, 0.9, 3)


def sock(col):
    return poly([(-0.15, 0.5), (0.15, 0.5), (0.15, -0.2), (0.45, -0.35), (0.4, -0.55), (-0.15, -0.55)], col, 0.9, 3)


class G2Ep22(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 22
    EP_TITLE = "무엇을 기준으로 나눌까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.room()
        self.two_ways()
        self.stationery()
        self.blocks_()
        self.qa("해 볼까요?", "사과, 자동차, 바나나, 비행기, 포도, 기차\n어떤 기준으로 나눌 수 있을까요?", "어떤 기준으로?",
                "해 볼까요? 사과, 자동차, 바나나, 비행기, 포도, 기차를 두 무리로 나누려면 어떤 기준이 좋을까요?",
                f"{g('먹을 수 있는 것')}과 {b('탈것')}", "먹는 것과 탈것", "먹을 수 있는 것인지, 타는 것인지를 기준으로 나누면 사과, 바나나, 포도와 자동차, 비행기, 기차로 나눌 수 있어요.",
                qsize=50, asize=60)
        self.qa("해 볼까요? 2", "빨간 공, 파란 공, 빨간 블록, 파란 블록\n색깔로 나누면 빨간 것은 몇 개일까요?", "빨간 것은 몇 개?",
                "하나 더 해 볼까요? 빨간 공, 파란 공, 빨간 블록, 파란 블록을 색깔을 기준으로 나누면 빨간 것은 몇 개일까요?",
                f"빨간 공, 빨간 블록 → {g('2개')}", f"{g('2개')}", "색깔이 기준이니 모양은 생각하지 않아요. 빨간 공과 빨간 블록, 2개예요.",
                qsize=50, asize=60, last=True)
        self.closing(f"분류할 때는 먼저 {b('기준')}을 정해요\n기준이 다르면 분류한 결과도 달라져요",
                     next_preview="2학년 23화 · 누가 나누어도 같은 기준")
        self.wait(0.5)

    def room(self):
        self.section("옷을 정리해요")
        items = VGroup(shirt(RED), pants(BLUE), sock(RED), shirt(BLUE), sock(BLUE), pants(RED)).arrange(RIGHT, buff=0.45).move_to([0, 0.9, 0])
        self.say("어지러운 옷", "방에 옷이 어지럽게 놓여 있어요. 옷장에 정리하려면 어떻게 나누면 좋을까요?")
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in items], lag_ratio=0.15), run_time=1.2)
        t = M(f"같은 것끼리 나누는 것을 {g('분류')}라고 해요", 54).move_to([0, -1.2, 0])
        self.say("분류", "이렇게 기준에 따라 같은 것끼리 나누는 것을 분류라고 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def two_ways(self):
        self.section("친구마다 다르게 나누었어요")
        def group(objs, x, title):
            g_ = VGroup(*objs).arrange(RIGHT, buff=0.2).scale(0.7)
            return VGroup(T(title, 34, INK), g_).arrange(DOWN, buff=0.2).move_to([x, 0, 0])
        a1 = group([shirt(RED), shirt(BLUE)], -4.6, "윗옷")
        a2 = group([pants(BLUE), pants(RED)], -2.3, "바지")
        a3 = group([sock(RED), sock(BLUE)], 0, "양말")
        row1 = VGroup(a1, a2, a3).move_to([-2.0, 1.2, 0])
        b1 = group([shirt(RED), sock(RED), pants(RED)], 0, "빨간 옷")
        b2 = group([shirt(BLUE), pants(BLUE), sock(BLUE)], 0, "파란 옷")
        row2 = VGroup(b1, b2).arrange(RIGHT, buff=0.8).move_to([-2.0, -0.6, 0])
        l1 = M(f"민지: {b('종류')}로", 46).move_to([4.4, 1.2, 0])
        l2 = M(f"준호: {o('색깔')}로", 46).move_to([4.4, -0.6, 0])
        self.say("민지와 준호", "민지는 윗옷, 바지, 양말로 나누었고, 준호는 빨간 옷과 파란 옷으로 나누었어요.")
        self.play(FadeIn(row1), FadeIn(l1), run_time=0.8)
        self.play(FadeIn(row2), FadeIn(l2), run_time=0.8)
        self.say("기준이 달라서", "두 사람의 결과가 다른 까닭은 나눈 기준이 달랐기 때문이에요. 민지는 옷의 종류, 준호는 색깔이 기준이에요.")
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def stationery(self):
        self.section("주어진 기준으로 나누기")
        t = M(f"기준: {b('쓰임')} (쓰는 것 / 자르는 것 / 붙이는 것)", 48).move_to([0, 1.8, 0])
        self.say("쓰임에 따라", "학용품을 쓰임에 따라 나누어 볼까요? 쓰는 것, 자르는 것, 붙이는 것.")
        self.play(FadeIn(t), run_time=0.5)
        cols = VGroup(
            VGroup(T("쓰는 것", 38, BLUE), T("연필 · 색연필 · 볼펜", 34, INK)).arrange(DOWN, buff=0.25),
            VGroup(T("자르는 것", 38, ORANGE), T("가위 · 칼", 34, INK)).arrange(DOWN, buff=0.25),
            VGroup(T("붙이는 것", 38, GREEN), T("풀 · 테이프", 34, INK)).arrange(DOWN, buff=0.25)).arrange(RIGHT, buff=1.0).move_to([0, 0.4, 0])
        self.play(LaggedStart(*[FadeIn(c) for c in cols], lag_ratio=0.3), run_time=1.0)
        t2 = M("주어진 기준에 맞추어 하나씩 넣어요", 48).move_to([0, -1.3, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def blocks_(self):
        self.section("기준을 정해 블록 나누기")
        def blk(shape, col, holes):
            base = (Square(0.9, fill_color=col, fill_opacity=0.9, stroke_color=INK, stroke_width=3) if shape == "s"
                    else Circle(radius=0.48, fill_color=col, fill_opacity=0.9, stroke_color=INK, stroke_width=3))
            hs = VGroup(*[Circle(radius=0.09, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=2) for _ in range(holes)]).arrange(RIGHT, buff=0.12).move_to(base)
            return VGroup(base, hs)
        bl = VGroup(blk("s", RED, 1), blk("c", BLUE, 2), blk("s", BLUE, 2), blk("c", RED, 1), blk("s", YELLOW, 2), blk("c", YELLOW, 1)).arrange(RIGHT, buff=0.4).move_to([0, 1.0, 0])
        self.say("블록을 살펴보아요", "블록을 살펴보면 모양, 색깔, 구멍의 수가 서로 달라요.")
        self.play(FadeIn(bl, lag_ratio=0.12), run_time=0.9)
        t = M(f"기준이 될 수 있는 것: {b('모양')} · {o('색깔')} · {g('구멍의 수')}", 48).move_to([0, -0.6, 0])
        self.say("무엇을 기준으로?", "모양, 색깔, 구멍의 수 가운데 하나를 기준으로 정해 나눌 수 있어요. 구멍의 수로 나누면 구멍이 1개인 것 3개, 2개인 것 3개예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)
