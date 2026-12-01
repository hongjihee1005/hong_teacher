"""「수학 원리 돋보기」 2학년 7화 — 칠교 조각에서 삼각형·사각형 찾기 (2-1 2단원 여러 가지 도형 5차시, 화 코드 2-1-2-b)

칠교판 7조각 살펴보기 → 삼각형 5개·사각형 2개로 분류 → 조각 2개·3개로 삼각형·사각형 만들기
→ 칠교 조각으로 여러 가지 모양 만들기 / 해 볼까요 2문제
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


S = 1.0   # 칠교판 한 변 4칸 → 4 * S
P = {  # 4×4 정사각형 칠교판 꼭짓점
    "big1": [(0, 0), (4, 0), (2, 2)],
    "big2": [(0, 0), (2, 2), (0, 4)],
    "mid": [(4, 2), (4, 4), (2, 4)],
    "sm1": [(2, 2), (3, 1), (3, 3)],
    "sm2": [(0, 4), (1, 3), (2, 4)],
    "sq": [(2, 2), (3, 3), (2, 4), (1, 3)],
    "par": [(4, 0), (4, 2), (3, 3), (3, 1)],
}
COL = {"big1": BLUE, "big2": GREEN, "mid": ORANGE, "sm1": RED, "sm2": PURPLE, "sq": YELLOW, "par": "#3BB3A8"}


def piece(k, s=0.9):
    return poly([(x * s, y * s) for x, y in P[k]], COL[k], 0.85, 4)


def board(s=0.9):
    return VGroup(*[piece(k, s) for k in P])


class G2Ep07(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 7
    EP_TITLE = "칠교 조각에서 삼각형·사각형 찾기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.look()
        self.sort()
        self.combine()
        self.shapes()
        self.qa("해 볼까요?", f"칠교 조각 7개 중 삼각형은 {o('□')}개, 사각형은 {o('□')}개", "삼각형과 사각형의 수",
                "해 볼까요? 칠교 조각 7개 중에서 삼각형은 몇 개, 사각형은 몇 개일까요?",
                f"삼각형 {g('5')}개 · 사각형 {g('2')}개", f"{g('5')}개, {g('2')}개", "변이 3개인 조각이 5개, 변이 4개인 조각이 2개예요.", qsize=52)
        self.qa("해 볼까요? 2", "작은 삼각형 조각 2개로\n만들 수 있는 도형은?", "작은 삼각형 2개로",
                "하나 더 해 볼까요? 크기가 같은 작은 삼각형 조각 2개를 이어 붙이면 어떤 도형을 만들 수 있을까요?",
                f"{g('삼각형')}, {g('사각형')}(정사각형·평행사변형)", "삼각형도, 사각형도",
                "긴 변끼리 붙이면 사각형, 짧은 변끼리 붙이면 더 큰 삼각형이 돼요. 어떻게 붙이느냐에 따라 달라져요.", qsize=62, asize=52, last=True)
        self.closing(f"칠교 조각은 {b('삼각형 5개')}와 {o('사각형 2개')}예요\n조각을 이어 붙여 새 모양을 만들어요",
                     next_preview="2학년 8화 · 쌓기나무로 모양 만들기")
        self.wait(0.5)

    def look(self):
        self.section("칠교판 살펴보기")
        bd = board(0.95).move_to([0, 0.7, 0])
        self.say("일곱 조각", "칠교판은 커다란 정사각형을 일곱 조각으로 나눈 놀이판이에요.")
        self.play(LaggedStart(*[FadeIn(p, scale=0.8) for p in bd], lag_ratio=0.15), run_time=1.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def sort(self):
        self.section("삼각형과 사각형으로 나누기")
        bd = board(0.95).move_to([0, 0.7, 0])
        self.add(bd)
        tris = VGroup(bd[0], bd[1], bd[2], bd[3], bd[4])
        quads = VGroup(bd[5], bd[6])
        self.say("변의 수를 세어요", "조각마다 변이 몇 개인지 세어 볼까요? 변이 3개면 삼각형, 4개면 사각형이에요.")
        self.play(tris.animate.arrange(RIGHT, buff=0.3).scale(0.6).move_to([-2.4, 1.2, 0]),
                  quads.animate.arrange(RIGHT, buff=0.3).scale(0.6).move_to([3.9, 1.2, 0]), run_time=1.4)
        l1 = M(f"{b('삼각형')} 5개", 54).move_to([-2.4, -0.6, 0])
        l2 = M(f"{o('사각형')} 2개", 54).move_to([3.9, -0.6, 0])
        self.say("삼각형 5개, 사각형 2개", "삼각형 조각은 5개, 사각형 조각은 2개예요. 크기는 달라도 삼각형은 모두 변이 3개예요.")
        self.play(FadeIn(l1), FadeIn(l2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def combine(self):
        self.section("조각을 이어 붙이기")
        a = piece("sm1", 1.6)
        c = piece("sm2", 1.6)
        a.move_to([-4.0, 0.8, 0]); c.move_to([-2.4, 0.8, 0])
        self.say("작은 삼각형 2개", "작은 삼각형 두 조각을 이어 붙여 볼까요?")
        self.play(FadeIn(a), FadeIn(c), run_time=0.5)
        sq = VGroup(poly([(0, 0), (2.0, 0), (0, 2.0)], RED, 0.85, 4), poly([(2.0, 0), (2.0, 2.0), (0, 2.0)], PURPLE, 0.85, 4)).move_to([-3.2, 0.8, 0])
        self.play(Transform(VGroup(a, c), sq), run_time=1.0)
        l1 = T("사각형", 40, ORANGE).next_to(sq, DOWN, buff=0.3)
        self.play(FadeIn(l1), run_time=0.4)
        t3 = VGroup(poly([(0, 0), (2.0, 0), (0, 2.0)], RED, 0.85, 4), poly([(0, 0), (0, 2.0), (-2.0, 0)], PURPLE, 0.85, 4)).move_to([2.8, 0.8, 0])
        l2 = T("더 큰 삼각형", 40, BLUE).next_to(t3, DOWN, buff=0.3)
        self.say("붙이는 방법에 따라", "다르게 붙이면 더 큰 삼각형이 되기도 해요. 어떤 변끼리 붙이느냐에 따라 다른 도형이 돼요.")
        self.play(FadeIn(t3), FadeIn(l2), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def shapes(self):
        self.section("칠교로 모양 만들기")
        s = 0.55
        def pc(k, dx, dy, rot=0):
            p = piece(k, s)
            p.rotate(rot)
            return p.shift([dx, dy, 0])
        # 집: 지붕(큰 삼각형 2개) + 몸통
        roof = VGroup(poly([(-2.2, 0), (0, 0), (0, 1.1)], BLUE, 0.85, 4), poly([(0, 0), (2.2, 0), (0, 1.1)], GREEN, 0.85, 4))
        body = VGroup(poly([(-1.1, -1.1), (0, -1.1), (0, 0), (-1.1, 0)], YELLOW, 0.85, 4), poly([(0, -1.1), (1.1, -1.1), (1.1, 0)], RED, 0.85, 4),
                      poly([(0, -1.1), (1.1, 0), (0, 0)], PURPLE, 0.85, 4))
        house = VGroup(roof, body).scale(1.3).move_to([-3.2, 0.7, 0])
        boat = VGroup(poly([(-1.6, 0), (1.6, 0), (1.0, -0.7), (-1.0, -0.7)], "#3BB3A8", 0.85, 4), poly([(0, 0.1), (0, 1.6), (1.2, 0.1)], ORANGE, 0.85, 4),
                      poly([(-0.1, 0.1), (-0.1, 1.2), (-0.9, 0.1)], BLUE, 0.85, 4)).scale(1.3).move_to([3.2, 0.7, 0])
        self.say("여러 가지 모양", "칠교 조각을 이리저리 옮기고 돌려서 집, 배처럼 여러 가지 모양을 만들 수 있어요.")
        self.play(FadeIn(house, lag_ratio=0.2), run_time=1.0)
        self.play(FadeIn(boat, lag_ratio=0.2), run_time=1.0)
        t = M("내가 만든 모양에 이름을 붙여 친구에게 소개해요", 46).move_to([0, -1.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
