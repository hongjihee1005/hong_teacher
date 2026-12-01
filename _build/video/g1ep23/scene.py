"""「수학 원리 돋보기」 1학년 23화 — 몇십: 20, 30, 40, 50 (1-1 5단원 50까지의 수 6차시, 화 코드 1-1-5-c)

10개씩 묶음 2개 → 20(이십, 스물) → 30(삼십, 서른) · 40(사십, 마흔) · 50(오십, 쉰) 쓰고 읽기
→ 10씩 뛰어 세기 → 몇십의 크기 비교(묶음이 많을수록 큼) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, CurvedArrow, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, stick10

READ = {20: ("이십", "스물"), 30: ("삼십", "서른"), 40: ("사십", "마흔"), 50: ("오십", "쉰")}


def bundles(k, h=1.8):
    return VGroup(*[stick10(BLUE, 0.28, h) for _ in range(k)]).arrange(RIGHT, buff=0.14)


class G1Ep23(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 23
    EP_TITLE = "몇십: 20, 30, 40, 50"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.twenty()
        self.all_tens()
        self.jump()
        self.compare()
        self.practice()
        self.practice2()
        self.closing(f"10개씩 묶음 {b('2개')}는 20, {b('3개')}는 30, {b('4개')}는 40, {b('5개')}는 50\n20 스물 · 30 서른 · 40 마흔 · 50 쉰",
                     next_preview="1학년 24화 · 몇십몇")
        self.wait(0.5)

    def twenty(self):
        self.section("10개씩 묶음 2개")
        bs = bundles(2, 2.6).move_to([-2.6, 0.6, 0])
        self.say("10개씩 묶음 2개", "10개씩 묶음이 2개 있어요. 모두 몇 개일까요?")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.3) for x in bs], lag_ratio=0.4), run_time=0.9)
        n = T("20", 160, GREEN).move_to([2.6, 0.9, 0])
        r = M(f"{b('이십')}, {o('스물')}", 64).next_to(n, DOWN, buff=0.3)
        self.say(f"{g('20')}: 이십, 스물", "10, 20. 10개씩 묶음 2개는 20이에요. 이십 또는 스물이라고 읽어요.")
        self.play(Write(n), run_time=0.7)
        self.play(FadeIn(r), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def all_tens(self):
        self.section("30, 40, 50")
        cols = VGroup()
        for k in (2, 3, 4, 5):
            v = k * 10
            cols.add(VGroup(bundles(k, 1.5), T(str(v), 72, GREEN), T(READ[v][0], 38, BLUE), T(READ[v][1], 38, ORANGE)).arrange(DOWN, buff=0.18))
        cols.arrange(RIGHT, buff=0.9, aligned_edge=DOWN).move_to([0, 0.3, 0])
        self.say("묶음이 하나씩 늘어나요", "10개씩 묶음이 하나씩 늘어나면 20, 30, 40, 50이 돼요.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cols], lag_ratio=0.35), run_time=2.0)
        self.say("서른, 마흔, 쉰", "30은 삼십 또는 서른, 40은 사십 또는 마흔, 50은 오십 또는 쉰이라고 읽어요.")
        for c in cols[1:]:
            self.play(Indicate(c[3], color=ORANGE, scale_factor=1.25), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def jump(self):
        self.section("10씩 뛰어 세기")
        nums = VGroup(*[T(str(v), 80, BLUE if v else INK) for v in (0, 10, 20, 30, 40, 50)]).arrange(RIGHT, buff=1.1).move_to([0, 0.0, 0])
        self.say("10씩 뛰어 세어요", "10씩 뛰어 세어 볼까요? 0, 10, 20, 30, 40, 50.")
        self.play(FadeIn(nums[0]), run_time=0.3)
        for k in range(1, 6):
            ar = CurvedArrow(nums[k - 1].get_top() + UP * 0.15, nums[k].get_top() + UP * 0.15, angle=-1.4, color=ORANGE, stroke_width=5)
            lab = T("+10", 32, ORANGE).next_to(ar, UP, buff=0.05)
            self.play(Create(ar), FadeIn(lab), FadeIn(nums[k]), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def compare(self):
        self.section("몇십의 크기 비교")
        a = bundles(3, 1.8).move_to([-3.2, 0.8, 0])
        c = bundles(5, 1.8).move_to([3.0, 0.8, 0])
        la = T("30", 80, BLUE).next_to(a, DOWN, buff=0.3)
        lc = T("50", 80, ORANGE).next_to(c, DOWN, buff=0.3)
        self.say("30과 50", "30과 50을 견주어 볼까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.7)
        t = M(f"묶음이 더 많은 {o('50')}이 더 커요 → 50은 30보다 큽니다", 50).move_to([0, -1.9, 0])
        self.say(f"묶음이 많은 {o('50')}", "10개씩 묶음이 3개와 5개. 묶음이 더 많은 50이 더 커요. 50은 30보다 큽니다.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        bs = bundles(4, 2.0).move_to([0, 1.1, 0])
        q = M(f"모두 몇 개일까요? 두 가지로 읽어 보세요", 54).move_to([0, -0.6, 0])
        self.say("모두 몇 개?", "해 볼까요? 10개씩 묶음이 몇 개인지 보고, 모두 몇 개인지 두 가지로 읽어 보세요.")
        self.play(FadeIn(bs), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 4개 → {g('40')} (사십, 마흔)", 58).move_to([0, -1.7, 0])
        self.say(f"{g('40')}", "10개씩 묶음 4개, 40이에요. 사십 또는 마흔이라고 읽어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"20, 30, {o('□')}, 50", 100).move_to([0, 1.0, 0])
        self.say("□에 알맞은 수는?", "하나 더 해 볼까요? 20, 30, 네모, 50. 네모에 알맞은 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"10씩 커져요 → {g('40')}", 64).move_to([0, -1.0, 0])
        self.say(f"{g('40')}", "10씩 커지고 있어요. 30 다음은 40이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
