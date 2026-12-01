"""「수학 원리 돋보기」 1학년 9화 — 모으기와 가르기 (1-1 3단원 덧셈과 뺄셈 2~3차시, 화 코드 1-1-3-a)

모으기·가르기가 필요한 생활 장면(두 접시의 떡을 한 접시로, 사탕을 두 친구에게) → 그림 보고 모으기
→ 연결 모형으로 가르기(5를 여러 가지로) → 9까지의 수 모으기·가르기 표 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, RoundedRectangle, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, cubes, dot, dots
from conceptkit import pair_card


def plate(w=2.6):
    return RoundedRectangle(width=w, height=1.1, corner_radius=0.5, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4)


class G1Ep09(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 9
    EP_TITLE = "모으기와 가르기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.gather()
        self.split()
        self.five_ways()
        self.chart()
        self.practice()
        self.practice2()
        self.closing(f"{b('모으기')}: 두 수를 하나로 · {o('가르기')}: 한 수를 둘로\n5는 1과 4, 2와 3, 3과 2, 4와 1로 가를 수 있어요",
                     next_preview="1학년 10화 · 덧셈·뺄셈 이야기 만들기")
        self.wait(0.5)

    def gather(self):
        self.section("모으기")
        p1 = plate().move_to([-4.3, 1.0, 0])
        p2 = plate().move_to([-0.9, 1.0, 0])
        d1 = dots(3, RED, cols=3, step=0.6, r=0.24).move_to(p1)
        d2 = dots(2, RED, cols=2, step=0.6, r=0.24).move_to(p2)
        big = plate(3.6).move_to([3.8, 1.0, 0])
        self.say("두 접시의 떡을 한 접시에 모아요", "두 접시에 떡이 3개와 2개 있어요. 한 접시에 모으면 모두 몇 개일까요?")
        self.play(FadeIn(p1), FadeIn(p2), FadeIn(d1), FadeIn(d2), run_time=0.8)
        self.play(FadeIn(big), run_time=0.4)
        moved = VGroup(d1.copy(), d2.copy())
        tgt = dots(5, RED, cols=5, step=0.6, r=0.24).move_to(big)
        self.play(moved[0].animate.move_to(VGroup(*tgt[:3])), moved[1].animate.move_to(VGroup(*tgt[3:])), run_time=1.0)
        card = pair_card(5, 3, 2, size=72).scale(0.72).move_to([0, -1.05, 0])
        self.say(f"3과 2를 모으면 {b('5')}", "3과 2를 모으면 5가 돼요. 이렇게 두 수를 하나로 합하는 것을 모으기라고 해요.")
        self.play(FadeIn(card), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def split(self):
        self.section("가르기")
        ds = dots(6, ORANGE, cols=6, step=0.7, r=0.28).move_to([0, 1.5, 0])
        self.say("사탕 6개를 두 친구에게 나누어요", "사탕 6개를 두 친구에게 나누어 주려고 해요. 어떻게 나눌 수 있을까요?")
        self.play(FadeIn(ds), run_time=0.6)
        left = VGroup(*ds[:2])
        right = VGroup(*ds[2:])
        self.play(left.animate.shift(LEFT * 1.3), right.animate.shift(RIGHT * 0.8), run_time=0.8)
        card = pair_card(6, 2, 4, size=72).scale(0.72).move_to([0, -1.05, 0])
        self.say(f"6은 {o('2')}와 {o('4')}로 가를 수 있어요", "한 친구에게 2개, 다른 친구에게 4개. 6을 2와 4로 갈랐어요. 한 수를 두 수로 나누는 것을 가르기라고 해요.")
        self.play(FadeIn(card), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def five_ways(self):
        self.section("5를 여러 가지로 가르기")
        rows = VGroup()
        for a in range(1, 5):
            cs = VGroup(cubes(a, BLUE, s=0.5), cubes(5 - a, ORANGE, s=0.5)).arrange(RIGHT, buff=0.35)
            t = M(f"{b(str(a))}와 {o(str(5 - a))}", 46)
            rows.add(VGroup(cs, t).arrange(RIGHT, buff=0.6))
        rows.arrange(DOWN, buff=0.4, aligned_edge=LEFT).move_to([0, 0.4, 0])
        self.say("연결 모형 5개를 둘로 갈라요", "연결 모형 5개를 둘로 갈라 볼까요? 떼는 곳을 바꾸면 여러 가지로 가를 수 있어요.")
        for r in rows:
            self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.6)
        self.say(f"1과 4, 2와 3, 3과 2, 4와 1", "5는 1과 4, 2와 3, 3과 2, 4와 1로 가를 수 있어요. 한쪽이 1씩 커지면 다른 쪽은 1씩 작아져요.")
        self.wait(1.8)
        self.settle()
        clear_stage(self, 0.5)

    def chart(self):
        self.section("9까지의 수 모으기")
        cards = VGroup(pair_card(7, 4, 3, size=60), pair_card(8, 5, 3, size=60), pair_card(9, 6, 3, size=60)).arrange(RIGHT, buff=1.2).move_to([0, 0.4, 0])
        self.say("큰 수도 모으고 가를 수 있어요", "9까지의 수도 모으기와 가르기를 할 수 있어요. 4와 3을 모으면 7, 5와 3을 모으면 8, 6과 3을 모으면 9예요.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cards], lag_ratio=0.4), run_time=1.6)
        t = M(f"구슬이나 손가락으로 {b('세어 보며')} 확인해요", 50).move_to([0, -1.8, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        card = pair_card("?", 4, 4, size=80).move_to([0, 0.8, 0])
        q = M(f"4와 4를 모으면 얼마일까요?", 60).move_to([0, -1.2, 0])
        self.say("4와 4를 모으면?", "해 볼까요? 4와 4를 모으면 얼마일까요?")
        self.play(FadeIn(card), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"넷, 다섯, 여섯, 일곱, 여덟 → {g('8')}", 58).move_to([0, -2.0, 0])
        self.say(f"{g('8')}", "4에서 이어 세면 다섯, 여섯, 일곱, 여덟. 4와 4를 모으면 8이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        card = pair_card(7, 2, "?", size=80).move_to([0, 0.8, 0])
        q = M(f"7은 2와 {o('□')}로 가를 수 있어요", 60).move_to([0, -1.2, 0])
        self.say("7은 2와 □", "하나 더 해 볼까요? 7을 2와 어떤 수로 가를 수 있을까요?")
        self.play(FadeIn(card), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"2와 {g('5')}를 모으면 7 → {g('5')}", 58).move_to([0, -2.0, 0])
        self.say(f"{g('5')}", "2와 5를 모으면 7이니까, 7은 2와 5로 가를 수 있어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
