"""「수학 원리 돋보기」 1학년 21화 — 10은 어떤 수일까? (1-1 5단원 50까지의 수 2~3차시, 화 코드 1-1-5-a)

9보다 1만큼 더 큰 수 10 → 10칸 틀 가득·손가락 열 개 → 쓰고 읽기(10, 십·열) → 주변에서 10 찾기
→ 10 가르기(1과 9 … 9와 1) → 10 만들기 놀이(수 카드 두 장의 합이 10) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, cubes, dot, dots, ten_frame


def card(v, c=BLUE, w=1.3, h=1.7):
    r = RoundedRectangle(width=w, height=h, corner_radius=0.15, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4)
    return VGroup(r, T(str(v), 80, c).move_to(r))


class G1Ep21(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 21
    EP_TITLE = "10은 어떤 수일까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.nine_plus()
        self.ways()
        self.read()
        self.around()
        self.split()
        self.game()
        self.practice()
        self.practice2()
        self.closing(f"{g('10')}은 9보다 1만큼 더 큰 수, {g('십')} 또는 {g('열')}이라고 읽어요\n10은 1과 9, 2와 8, 3과 7, 4와 6, 5와 5로 가를 수 있어요",
                     next_preview="1학년 22화 · 십몇, 그리고 모으기·가르기")
        self.wait(0.5)

    def nine_plus(self):
        self.section("9 다음 수")
        f = ten_frame(9, cell=1.0).move_to([-2.6, 0.6, 0])
        n = T("9", 140, BLUE).move_to([3.2, 0.6, 0])
        self.say("10칸 틀에 구슬 9개", "10칸 틀에 구슬이 9개 있어요. 한 칸이 비었어요.")
        self.play(FadeIn(f), Write(n), run_time=0.8)
        extra = dot(GREEN, 0.33).move_to(f[0][9])
        self.say(f"하나를 더 놓으면 {g('10')}", "빈 칸에 구슬 하나를 더 놓으면 10칸이 꽉 차요. 9보다 1만큼 더 큰 수, 10이에요.")
        self.play(FadeIn(extra, scale=1.5), n.animate.become(T("10", 140, GREEN).move_to(n)), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ways(self):
        self.section("10을 여러 가지로")
        f = ten_frame(10, cell=0.7).move_to([-4.2, 0.6, 0])
        cs = cubes(10, BLUE, s=0.42).move_to([0.3, 0.6, 0])
        ds = dots(10, ORANGE, cols=5, step=0.5, r=0.2).move_to([4.6, 0.6, 0])
        labs = VGroup(T("10칸 틀", 34, INK).next_to(f, DOWN, buff=0.3), T("연결 모형", 34, INK).next_to(cs, DOWN, buff=0.3),
                      T("5씩 두 줄", 34, INK).next_to(ds, DOWN, buff=0.3))
        self.say("10을 여러 가지로 나타내요", "10을 여러 가지로 나타내 볼까요? 10칸 틀을 가득 채우거나, 연결 모형 10개를 잇거나, 5개씩 두 줄로 놓을 수 있어요.")
        self.play(LaggedStart(FadeIn(f), FadeIn(cs), FadeIn(ds), lag_ratio=0.4), FadeIn(labs), run_time=1.6)
        t = M(f"5와 5를 모으면 {g('10')}", 56).move_to([0, -1.8, 0])
        self.say(f"5씩 두 줄이면 {g('10')}", "5개씩 두 줄로 놓으면 세기 쉬워요. 5와 5를 모으면 10이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("쓰고 읽기")
        n = T("10", 220, GREEN).move_to([-2.6, 0.4, 0])
        r = M(f"쓰기: {g('10')}\n읽기: {b('십')}, {o('열')}", 72).move_to([2.8, 0.4, 0])
        self.say(f"10은 {b('십')} 또는 {o('열')}", "10은 1과 0을 나란히 써요. 십 또는 열이라고 읽어요.")
        self.play(Write(n), run_time=1.0)
        self.play(FadeIn(r), run_time=0.6)
        ex = M(f"사탕 {o('열')} 개 · {b('십')} 쪽", 50).move_to([0, -1.8, 0])
        self.say("열 개, 십 쪽", "물건을 셀 때는 사탕 열 개처럼, 수를 읽을 때는 십 쪽처럼 읽어요.")
        self.play(FadeIn(ex), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def around(self):
        self.section("주변에서 10 찾기")
        hands = VGroup(*[VGroup(*[RoundedRectangle(width=0.28, height=1.0, corner_radius=0.12, fill_color="#FFD9B5", fill_opacity=1, stroke_color=INK, stroke_width=3)
                                  for _ in range(5)]).arrange(RIGHT, buff=0.08) for _ in range(2)]).arrange(RIGHT, buff=0.9).move_to([-3.2, 0.7, 0])
        pins = VGroup(*[dot(PURPLE, 0.2) for _ in range(10)])
        rows = [[0], [1, 2], [3, 4, 5], [6, 7, 8, 9]]
        for r_, idx in enumerate(rows):
            for c_, i in enumerate(idx):
                pins[i].move_to([3.2 + (c_ - (len(idx) - 1) / 2) * 0.55, 1.5 - r_ * 0.5, 0])
        l1 = T("손가락 10개", 38, INK).next_to(hands, DOWN, buff=0.3)
        l2 = T("볼링 핀 10개", 38, INK).next_to(pins, DOWN, buff=0.3)
        self.say("우리 주변의 10", "우리 주변에서도 10을 찾을 수 있어요. 두 손의 손가락은 모두 10개, 볼링 핀도 10개예요.")
        self.play(FadeIn(hands), FadeIn(l1), run_time=0.7)
        self.play(FadeIn(pins, lag_ratio=0.08), FadeIn(l2), run_time=0.9)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def split(self):
        self.section("10 가르기")
        rows = VGroup()
        for a in range(1, 10):
            cs = VGroup(cubes(a, BLUE, s=0.34), cubes(10 - a, ORANGE, s=0.34)).arrange(RIGHT, buff=0.18)
            t = M(f"{b(str(a))}와 {o(str(10 - a))}", 36)
            rows.add(VGroup(t, cs).arrange(RIGHT, buff=0.35))
        left = VGroup(*rows[:5]).arrange(DOWN, buff=0.18, aligned_edge=LEFT)
        right = VGroup(*rows[5:]).arrange(DOWN, buff=0.18, aligned_edge=LEFT)
        VGroup(left, right).arrange(RIGHT, buff=0.9, aligned_edge=UP).move_to([0, 0.5, 0])
        self.say("10을 둘로 갈라요", "연결 모형 10개를 둘로 갈라 볼까요? 1과 9, 2와 8, 3과 7, 4와 6, 5와 5 …")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.15), run_time=2.2)
        self.say("한쪽이 1 커지면 다른 쪽은 1 작아져요", "한쪽이 1씩 커지면 다른 쪽은 1씩 작아져요. 이 짝들을 잘 알아 두면 덧셈과 뺄셈이 쉬워져요.")
        self.wait(1.8)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("10 만들기 놀이")
        hand = VGroup(*[card(v) for v in [3, 6, 7, 2, 8]]).arrange(RIGHT, buff=0.35).move_to([0, 1.2, 0])
        self.say("두 장을 골라 10을 만들어요", "10 만들기 놀이예요. 수 카드 두 장을 골라 합이 10이 되게 만들어 봐요.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in hand], lag_ratio=0.15), run_time=1.0)
        p1 = VGroup(SurroundingRectangle(hand[0], color=GREEN, buff=0.08), SurroundingRectangle(hand[2], color=GREEN, buff=0.08))
        p2 = VGroup(SurroundingRectangle(hand[3], color=PURPLE, buff=0.08), SurroundingRectangle(hand[4], color=PURPLE, buff=0.08))
        t = M(f"{g('3과 7')}, {b('2와 8')} → 모두 10", 56).move_to([0, -1.0, 0])
        self.say("3과 7, 2와 8", "3과 7을 모으면 10, 2와 8을 모아도 10이에요. 6은 짝인 4가 없어서 남아요.")
        self.play(Create(p1), run_time=0.5)
        self.play(Create(p2), FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        f = ten_frame(6, cell=0.9).move_to([0, 1.2, 0])
        q = M(f"10이 되려면 구슬이 몇 개 더 있어야 할까요?", 54).move_to([0, -0.5, 0])
        self.say("몇 개 더 있으면 10?", "해 볼까요? 10칸 틀에 구슬이 6개 있어요. 10이 되려면 몇 개가 더 있어야 할까요?")
        self.play(FadeIn(f), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"빈 칸이 {g('4')}개 → 6과 4를 모으면 10", 56).move_to([0, -1.6, 0])
        self.say(f"{g('4')}개", "빈 칸이 4개예요. 6과 4를 모으면 10이니까 4개가 더 있어야 해요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"10은 3과 {o('□')}로 가를 수 있어요", 70).move_to([0, 1.0, 0])
        self.say("10은 3과 □", "하나 더 해 볼까요? 10은 3과 어떤 수로 가를 수 있을까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"3과 {g('7')}을 모으면 10 → {g('7')}", 60).move_to([0, -1.0, 0])
        self.say(f"{g('7')}", "3과 7을 모으면 10이니까, 10은 3과 7로 가를 수 있어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
