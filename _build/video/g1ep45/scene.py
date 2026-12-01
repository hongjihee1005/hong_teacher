"""「수학 원리 돋보기」 1학년 45화 — 나만의 규칙 만들기 (1-2 5단원 규칙 찾기 3~4, 7차시, 화 코드 1-2-5-b)

연결 모형·바둑돌로 규칙 만들고 설명하기 → 무늬 배열로 규칙 만들기(색·모양을 번갈아)
→ 크기·색깔·위치(방향)가 바뀌는 규칙 → 규칙을 수나 몸동작으로 나타내기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, PI, Arrow, Circle, Create, FadeIn, FadeOut, Indicate, LaggedStart, Rectangle, Square, SurroundingRectangle,
                   Triangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, cube, dot


def stone(black=True, r=0.32):
    return Circle(radius=r, fill_color=INK if black else "#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3)


class G1Ep45(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 45
    EP_TITLE = "나만의 규칙 만들기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.cubes_rule()
        self.stones()
        self.size_dir()
        self.as_numbers()
        self.practice()
        self.practice2()
        self.closing(f"색·모양·크기·방향을 {b('되풀이')}하면 규칙을 만들 수 있어요\n만든 규칙은 말이나 수로 친구에게 설명해요",
                     next_preview="1학년 46화 · 수 배열표의 규칙")
        self.wait(0.5)

    def cubes_rule(self):
        self.section("연결 모형으로")
        cols = [RED, RED, BLUE] * 3
        cs = VGroup(*[cube(c, 0.7) for c in cols])
        for k, c_ in enumerate(cs):
            c_[0].move_to([k * 0.7, 0, 0])
            c_[1].next_to(c_[0], UP, buff=0)
        cs.move_to([0, 1.0, 0])
        self.say("빨강, 빨강, 파랑", "연결 모형으로 규칙을 만들어 볼까요? 빨강, 빨강, 파랑을 되풀이해서 이었어요.")
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in cs], lag_ratio=0.12), run_time=1.4)
        t = M(f"\"빨강 두 개, 파랑 한 개가 되풀이돼요\"", 54).move_to([0, -0.8, 0])
        self.say("규칙을 말로 설명해요", "만든 규칙을 친구에게 말로 설명해요. 빨강 두 개, 파랑 한 개가 되풀이돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def stones(self):
        self.section("바둑돌로")
        rows = VGroup()
        pat = [True, False, False]
        for r in range(2):
            rows.add(VGroup(*[stone(pat[(k + r) % 3]) for k in range(9)]).arrange(RIGHT, buff=0.22))
        rows.arrange(DOWN, buff=0.4).move_to([0, 0.9, 0])
        self.say("검은 돌 하나, 흰 돌 둘", "바둑돌로도 만들 수 있어요. 검은 돌 하나, 흰 돌 둘을 되풀이해요. 아랫줄은 한 칸씩 밀어서 놓았어요.")
        self.play(FadeIn(rows[0], lag_ratio=0.1), run_time=1.0)
        self.play(FadeIn(rows[1], lag_ratio=0.1), run_time=1.0)
        t = M(f"줄마다 {b('한 칸씩 밀리는')} 규칙도 있어요", 52).move_to([0, -1.0, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def size_dir(self):
        self.section("크기와 방향이 바뀌는 규칙")
        sizes = VGroup(*[Circle(radius=r, fill_color=GREEN, fill_opacity=0.85, stroke_color=INK, stroke_width=3) for r in (0.25, 0.45, 0.25, 0.45, 0.25, 0.45)]).arrange(RIGHT, buff=0.35).move_to([-2.6, 1.0, 0])
        arrows = VGroup(*[Arrow([0, 0, 0], [0.8, 0, 0], buff=0, color=ORANGE, stroke_width=8).rotate(a) for a in (0, PI / 2, PI, -PI / 2, 0, PI / 2)]).arrange(RIGHT, buff=0.35).move_to([3.0, 1.0, 0])
        l1 = T("작게·크게", 38, INK).next_to(sizes, DOWN, buff=0.3)
        l2 = T("한 바퀴 돌아가며", 38, INK).next_to(arrows, DOWN, buff=0.3)
        self.say("크기, 방향", "규칙은 색뿐 아니라 크기나 방향으로도 만들 수 있어요. 작게, 크게, 작게, 크게. 화살표는 오른쪽, 위, 왼쪽, 아래로 돌아가요.")
        self.play(FadeIn(sizes, lag_ratio=0.1), FadeIn(l1), run_time=1.0)
        self.play(FadeIn(arrows, lag_ratio=0.1), FadeIn(l2), run_time=1.0)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def as_numbers(self):
        self.section("규칙을 수로 나타내기")
        cols = [RED, RED, BLUE] * 3
        bs = VGroup(*[dot(c, 0.3) for c in cols]).arrange(RIGHT, buff=0.3).move_to([0, 1.3, 0])
        nums = VGroup(*[T("1" if c == RED else "2", 50, INK).next_to(bs[k], DOWN, buff=0.3) for k, c in enumerate(cols)])
        self.say("빨강은 1, 파랑은 2", "빨강을 1, 파랑을 2로 바꾸어 볼까요? 1, 1, 2, 1, 1, 2 … 규칙을 수로 나타낼 수 있어요.")
        self.play(FadeIn(bs), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(n) for n in nums], lag_ratio=0.12), run_time=1.2)
        t = M(f"몸으로도: {o('손뼉, 손뼉, 발 구르기')}", 50).move_to([0, -1.0, 0])
        self.say("몸동작으로도", "몸동작으로도 나타낼 수 있어요. 손뼉, 손뼉, 발 구르기.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        cols = [YELLOW, BLUE, BLUE, YELLOW, BLUE, BLUE, YELLOW]
        bs = VGroup(*[dot(c, 0.32) for c in cols]).arrange(RIGHT, buff=0.3).move_to([0, 1.0, 0])
        t = M(f"노랑을 1, 파랑을 2로 바꾸어 수로 나타내면?", 56).move_to([0, -0.6, 0])
        self.say("수로 나타내면?", "해 볼까요? 노랑을 1, 파랑을 2로 바꾸어 이 규칙을 수로 나타내 보세요.")
        self.play(FadeIn(bs), FadeIn(t), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{g('1, 2, 2, 1, 2, 2, 1')}", 66).move_to([0, -1.8, 0])
        self.say("1, 2, 2", "1, 2, 2, 1, 2, 2, 1. 1, 2, 2가 되풀이돼요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"□ ○ ○ □ ○ ○ … 를\n몸동작으로 나타내 보세요", 62).move_to([0, 1.0, 0])
        self.say("몸동작으로", "하나 더 해 볼까요? 네모, 동그라미, 동그라미를 되풀이하는 규칙을 몸동작으로 나타내 보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"예) {b('발 구르기')}, {o('손뼉, 손뼉')} 되풀이", 58).move_to([0, -1.2, 0])
        self.say("예: 발 구르기, 손뼉, 손뼉", "예를 들면 네모는 발 구르기, 동그라미는 손뼉으로 정해서 발 구르기, 손뼉, 손뼉을 되풀이해요. 다른 동작으로 정해도 좋아요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
