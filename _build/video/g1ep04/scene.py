"""「수학 원리 돋보기」 1학년 4화 — 1만큼 더 큰 수, 1만큼 더 작은 수 (1-1 1단원 9까지의 수 8차시, 화 코드 1-1-1-d)

딱지치기(딱지 하나 따면 1만큼 더 큰 수, 하나 잃으면 1만큼 더 작은 수) → 연결 모형 하나 붙이기·떼기
→ 수의 순서에서 바로 다음 수·바로 앞 수 → 수 알아맞히기 놀이 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Arrow, Create, CurvedArrow, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle,
                   Square, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, cubes


def ddakji(color):
    sq = Square(0.9, fill_color=color, fill_opacity=1, stroke_color=INK, stroke_width=4).rotate(0.785)
    x1 = Square(0.5, fill_color="#FFFFFF", fill_opacity=0.35, stroke_width=0).rotate(0.785).move_to(sq)
    return VGroup(sq, x1)


class G1Ep04(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 4
    EP_TITLE = "1만큼 더 큰 수, 1만큼 더 작은 수"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.game()
        self.cube_show()
        self.line()
        self.guess()
        self.practice()
        self.practice2()
        self.closing(f"{b('1만큼 더 큰 수')}: 바로 다음 수\n{o('1만큼 더 작은 수')}: 바로 앞 수",
                     next_preview="1학년 5화 · 아무것도 없으면? 0")
        self.wait(0.5)

    def game(self):
        self.section("딱지치기")
        mine = VGroup(*[ddakji(BLUE) for _ in range(5)]).arrange(RIGHT, buff=0.3).move_to([-1.4, 1.0, 0])
        cnt = T("5", 120, BLUE).move_to([4.6, 1.0, 0])
        self.say("내 딱지는 5장", "친구와 딱지치기를 해요. 지금 내 딱지는 5장이에요.")
        self.play(LaggedStart(*[FadeIn(d, shift=DOWN * 0.2) for d in mine], lag_ratio=0.12), Write(cnt), run_time=1.2)
        win = ddakji(ORANGE).next_to(mine, RIGHT, buff=0.3)
        self.say(f"하나를 따면 {b('6')}장", "친구의 딱지를 하나 땄어요! 이제 몇 장일까요? 5보다 하나 많은 6장이에요.")
        self.play(FadeIn(win, shift=LEFT * 0.6), cnt.animate.become(T("6", 120, GREEN).move_to(cnt)), run_time=0.8)
        t1 = M(f"6은 5보다 {b('1만큼 더 큰 수')}", 56).move_to([0, -1.0, 0])
        self.play(FadeIn(t1), run_time=0.5)
        self.wait(1.0)
        self.say(f"하나를 잃으면 {o('5')}장", "이번에는 내가 하나를 잃었어요. 6장에서 하나가 줄어 다시 5장이 되었어요.")
        self.play(FadeOut(win, shift=RIGHT * 0.8), cnt.animate.become(T("5", 120, ORANGE).move_to(cnt)), run_time=0.8)
        t2 = M(f"5는 6보다 {o('1만큼 더 작은 수')}", 56).move_to([0, -2.0, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def cube_show(self):
        self.section("연결 모형으로")
        base = cubes(4, BLUE, s=0.8).move_to([-2.4, 0.7, 0])
        n0 = T("4", 100, BLUE).next_to(base, DOWN, buff=0.4)
        self.say("연결 모형 4개", "연결 모형 4개가 있어요.")
        self.play(FadeIn(base, lag_ratio=0.1), FadeIn(n0), run_time=0.8)
        plus = cubes(5, BLUE, s=0.8).move_to([3.0, 0.7, 0])
        plus[4][0].set_fill(GREEN)
        plus[4][1].set_fill(GREEN)
        n1 = T("5", 100, GREEN).next_to(plus, DOWN, buff=0.4)
        self.say(f"하나 붙이면 {b('5')}", "하나를 더 붙이면 5개. 5는 4보다 1만큼 더 큰 수예요.")
        self.play(FadeIn(plus), FadeIn(n1), run_time=0.8)
        self.wait(1.0)
        self.play(FadeOut(plus), FadeOut(n1), run_time=0.4)
        minus = cubes(3, BLUE, s=0.8).move_to([3.0, 0.7, 0])
        n2 = T("3", 100, ORANGE).next_to(minus, DOWN, buff=0.4)
        self.say(f"하나 떼면 {o('3')}", "하나를 떼면 3개. 3은 4보다 1만큼 더 작은 수예요.")
        self.play(FadeIn(minus), FadeIn(n2), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def line(self):
        self.section("수의 순서로 보면")
        nums = VGroup(*[T(str(k), 80, INK) for k in range(1, 10)]).arrange(RIGHT, buff=0.6).move_to([0, 1.1, 0])
        self.say("1부터 9까지 차례로", "1부터 9까지 수를 차례로 놓아 볼까요?")
        self.play(FadeIn(nums, lag_ratio=0.1), run_time=1.0)
        c = nums[6]
        box = SurroundingRectangle(c, color=INK, buff=0.15)
        ar1 = CurvedArrow(c.get_top() + UP * 0.1, nums[7].get_top() + UP * 0.1, angle=-1.6, color=BLUE, stroke_width=6)
        ar2 = CurvedArrow(c.get_bottom() + DOWN * 0.1, nums[5].get_bottom() + DOWN * 0.1, angle=-1.6, color=ORANGE, stroke_width=6)
        t1 = M(f"7보다 1만큼 더 큰 수 → {b('8')} (바로 다음 수)", 46).move_to([0, -0.9, 0])
        t2 = M(f"7보다 1만큼 더 작은 수 → {o('6')} (바로 앞 수)", 46).move_to([0, -1.7, 0])
        self.say(f"바로 다음 수 {b('8')}, 바로 앞 수 {o('6')}", "7을 볼까요? 7보다 1만큼 더 큰 수는 바로 다음 수 8, 1만큼 더 작은 수는 바로 앞 수 6이에요.")
        self.play(Create(box), run_time=0.4)
        self.play(Create(ar1), nums[7].animate.set_color(BLUE), FadeIn(t1), run_time=0.8)
        self.play(Create(ar2), nums[5].animate.set_color(ORANGE), FadeIn(t2), run_time=0.8)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def guess(self):
        self.section("수 알아맞히기 놀이")
        card = VGroup(RoundedRectangle(width=2.2, height=2.8, corner_radius=0.25, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=6),
                      T("?", 140, ORANGE)).move_to([-4.0, 0.3, 0])
        card[1].move_to(card[0])
        hint = M(f"내 수는 {b('3')}보다\n1만큼 더 큰 수예요", 52).move_to([1.6, 0.6, 0])
        self.say("친구가 숨긴 수는?", "수 알아맞히기 놀이예요. 친구가 수 카드를 숨기고 말해요. 내 수는 3보다 1만큼 더 큰 수예요. 무슨 수일까요?")
        self.play(FadeIn(card), FadeIn(hint), run_time=0.8)
        self.wait(1.6)
        self.say(f"3 바로 다음 수 → {g('4')}", "3 바로 다음 수는 4. 친구가 숨긴 수는 4예요.")
        self.play(card[1].animate.become(T("4", 140, GREEN).move_to(card[0])), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"8보다 {b('1만큼 더 큰 수')}는?", 72).move_to([0, 1.0, 0])
        self.say("8보다 1만큼 더 큰 수는?", "해 볼까요? 8보다 1만큼 더 큰 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"8 바로 다음 수 → {g('9')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('9')}", "8 바로 다음 수, 9예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"{o('□')}보다 1만큼 더 큰 수는 3이에요.\n{o('□')}는 무엇일까요?", 62).move_to([0, 1.0, 0])
        self.say("□보다 1만큼 더 큰 수가 3", "하나 더 해 볼까요? 어떤 수보다 1만큼 더 큰 수가 3이에요. 어떤 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"3 바로 앞 수 → {g('2')}", 66).move_to([0, -1.2, 0])
        self.say(f"{g('2')}", "3이 1만큼 더 큰 수라면, 어떤 수는 3 바로 앞 수인 2예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
