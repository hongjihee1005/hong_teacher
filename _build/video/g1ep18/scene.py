"""「수학 원리 돋보기」 1학년 18화 — 어느 것이 더 무거울까? (1-1 4단원 비교하기 3차시, 화 코드 1-1-4-b)

크기만 보고는 알 수 없어요(큰 풍선 vs 작은 돌) → 양손에 들어 보기 → 시소·양팔 저울(내려간 쪽이 더 무겁다)
→ 세 물건: 가장 무겁다·가장 가볍다 → 무게 비교 놀이 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Circle, Create, Ellipse, FadeIn, FadeOut, Indicate, LaggedStart, Line, Polygon, Rectangle,
                   RoundedRectangle, SurroundingRectangle, VGroup, Write, rotate_vector)
import numpy as np

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, kid


def seesaw(tilt=0.0, w=7.0, left=None, right=None, y=-0.6):
    """기울기 tilt(라디안, 양수면 오른쪽이 내려감)인 시소와 양 끝에 놓인 물건"""
    base = Polygon([-0.5, y - 1.0, 0], [0.5, y - 1.0, 0], [0, y, 0], fill_color=SOFT, fill_opacity=1, stroke_color=INK, stroke_width=3)
    d = rotate_vector(np.array([w / 2, 0, 0]), -tilt)
    c = np.array([0, y, 0])
    board = Line(c - d, c + d, color="#8B5A2B", stroke_width=14)
    g_ = VGroup(base, board)
    if left is not None:
        left.move_to(c - d, aligned_edge=DOWN).shift(UP * 0.08)
        g_.add(left)
    if right is not None:
        right.move_to(c + d, aligned_edge=DOWN).shift(UP * 0.08)
        g_.add(right)
    return g_


def rock(s=0.7):
    return Polygon(*[np.array([np.cos(t) * s * (1 + 0.15 * np.sin(3 * t)), np.sin(t) * s * 0.7, 0]) for t in np.linspace(0, 2 * np.pi, 12, endpoint=False)],
                   fill_color="#8C8C8C", fill_opacity=1, stroke_color=INK, stroke_width=3)


def balloon(c=RED, s=1.0):
    return Ellipse(width=1.3 * s, height=1.6 * s, fill_color=c, fill_opacity=0.9, stroke_color=INK, stroke_width=3)


def box(w, h, c):
    return Rectangle(width=w, height=h, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=3)


class G1Ep18(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 18
    EP_TITLE = "어느 것이 더 무거울까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.size_trap()
        self.hands()
        self.see_saw()
        self.three()
        self.game()
        self.practice()
        self.practice2()
        self.closing(f"무게는 {b('들어 보거나')} 시소·저울에 올려 견주어요\n{b('내려간 쪽')}이 더 무거워요 · 더 무겁다 · 더 가볍다",
                     next_preview="1학년 19화 · 어느 것이 더 넓을까?")
        self.wait(0.5)

    def size_trap(self):
        self.section("크면 무거울까?")
        bl = balloon(RED, 1.4).move_to([-3.0, 0.8, 0])
        rk = rock(0.5).move_to([3.0, 0.4, 0])
        l1 = T("큰 풍선", 40, INK).next_to(bl, DOWN, buff=0.3)
        l2 = T("작은 돌", 40, INK).next_to(rk, DOWN, buff=0.3)
        self.say("큰 풍선과 작은 돌", "큰 풍선과 작은 돌이 있어요. 크기가 큰 풍선이 더 무거울까요?")
        self.play(FadeIn(bl), FadeIn(rk), FadeIn(l1), FadeIn(l2), run_time=0.7)
        t = M(f"크기가 커도 {o('더 가벼울')} 수 있어요", 56).move_to([0, -1.6, 0])
        self.say("크기만 보고는 알 수 없어요", "풍선은 크지만 아주 가벼워요. 작은 돌이 더 무거워요. 크기만 보고는 무게를 알 수 없어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def hands(self):
        self.section("양손에 들어 보기")
        k = kid(GREEN, 2.0).move_to([0, 0.2, 0])
        lb = box(0.9, 0.9, ORANGE).move_to([-1.7, 0.4, 0])
        rb = box(0.9, 0.9, BLUE).move_to([1.7, 0.4, 0])
        l1 = T("공책", 36, INK).next_to(lb, UP, buff=0.2)
        l2 = T("사전", 36, INK).next_to(rb, UP, buff=0.2)
        self.say("양손에 하나씩 들어 봐요", "공책과 사전을 양손에 하나씩 들어 볼까요?")
        self.play(FadeIn(k), FadeIn(lb), FadeIn(rb), FadeIn(l1), FadeIn(l2), run_time=0.7)
        self.play(rb.animate.shift(DOWN * 0.7), l2.animate.shift(DOWN * 0.7), lb.animate.shift(UP * 0.2), l1.animate.shift(UP * 0.2), run_time=0.8)
        t = M(f"손이 {b('더 아래로 내려가는')} 사전이 더 무거워요", 52).move_to([0, -1.7, 0])
        self.say(f"사전이 {b('더 무거워요')}", "사전을 든 손이 더 아래로 내려가요. 사전이 더 무겁고, 공책은 더 가벼워요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def see_saw(self):
        self.section("시소에 올려 보기")
        s0 = seesaw(0.0, left=box(0.8, 0.8, ORANGE), right=box(0.8, 0.8, BLUE))
        self.say("시소 양쪽에 올려요", "시소 양쪽에 물건을 하나씩 올려 볼까요?")
        self.play(FadeIn(s0), run_time=0.6)
        s1 = seesaw(0.2, left=box(0.8, 0.8, ORANGE), right=box(0.8, 0.8, BLUE))
        self.play(s0.animate.become(s1), run_time=1.0)
        t = M(f"{b('내려간 쪽')}이 더 무거워요 → 파랑 상자가 더 무거워요", 50).move_to([0, 1.8, 0])
        self.say(f"내려간 쪽이 {b('더 무거워요')}", "오른쪽이 내려갔어요. 내려간 쪽의 파랑 상자가 더 무겁고, 올라간 쪽의 주황 상자가 더 가벼워요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three(self):
        self.section("세 개 견주기")
        objs = VGroup(*[VGroup(o_, T(n, 36, INK)).arrange(DOWN, buff=0.25) for o_, n in
                        [(balloon(YELLOW, 0.5), "풍선"), (box(1.0, 1.0, BLUE), "책"), (rock(0.55), "돌")]]).arrange(RIGHT, buff=1.6).move_to([0, 1.0, 0])
        self.say("풍선, 책, 돌을 견주어요", "풍선, 책, 돌. 셋을 둘씩 들어 보며 견주어 볼까요?")
        self.play(FadeIn(objs, lag_ratio=0.2), run_time=0.8)
        t1 = M(f"돌이 {b('가장 무거워요')} · 풍선이 {o('가장 가벼워요')}", 52).move_to([0, -1.4, 0])
        self.say(f"{b('가장 무겁다')}, {o('가장 가볍다')}", "들어 보니 돌이 가장 무겁고, 풍선이 가장 가벼워요.")
        self.play(Indicate(objs[2], color=BLUE), Indicate(objs[0], color=ORANGE), FadeIn(t1), run_time=0.9)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("무게 비교 놀이")
        rule = M(f"필통보다 {o('더 가벼운 것')}을 찾아요!", 56).move_to([0, 1.8, 0])
        items = VGroup(*[VGroup(box(w, h, c), T(n, 34, INK)).arrange(DOWN, buff=0.2) for w, h, c, n in
                         [(0.4, 1.0, YELLOW, "연필"), (1.4, 0.9, ORANGE, "필통"), (1.0, 0.4, GREEN, "지우개"), (1.2, 1.5, BLUE, "가방")]]).arrange(RIGHT, buff=1.0).move_to([0, 0.2, 0])
        self.say("필통보다 가벼운 것 찾기", "무게 비교 놀이예요. 필통보다 더 가벼운 물건을 찾아 양손에 들고 견주어 봐요.")
        self.play(FadeIn(rule), FadeIn(items, lag_ratio=0.15), run_time=0.9)
        marks = VGroup(SurroundingRectangle(items[0], color=GREEN, buff=0.12), SurroundingRectangle(items[2], color=GREEN, buff=0.12))
        self.say("연필과 지우개", "연필과 지우개는 필통보다 가벼워요. 가방은 필통보다 무거워요.")
        self.play(Create(marks), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        s = seesaw(-0.2, left=box(0.8, 0.8, PURPLE), right=box(0.8, 0.8, GREEN), y=0.4)
        l1 = T("보라", 36, PURPLE).next_to(s[2], UP, buff=0.2)
        l2 = T("초록", 36, GREEN).next_to(s[3], UP, buff=0.2)
        q = M(f"어느 상자가 {b('더 무거울까요')}?", 60).move_to([0, -1.4, 0])
        self.say("어느 상자가 더 무거울까요?", "해 볼까요? 시소가 이렇게 기울었어요. 어느 상자가 더 무거울까요?")
        self.play(FadeIn(s), FadeIn(l1), FadeIn(l2), FadeIn(q), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"내려간 쪽 → {g('보라 상자')}", 58).move_to([0, -2.1, 0])
        self.say(f"{g('보라 상자')}", "왼쪽이 내려갔으니 보라 상자가 더 무거워요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"큰 상자는 언제나 작은 상자보다 무거울까요?", 58).move_to([0, 1.0, 0])
        self.say("크면 언제나 무거울까요?", "하나 더 해 볼까요? 큰 상자는 언제나 작은 상자보다 무거울까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"아니에요. 속에 든 것에 따라 달라요\n{b('들어 보거나 저울로')} 견주어야 해요", 54).move_to([0, -1.0, 0])
        self.say("들어 보거나 저울로", "아니에요. 큰 상자가 비어 있으면 더 가벼울 수도 있어요. 무게는 들어 보거나 저울에 올려서 견주어야 해요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
