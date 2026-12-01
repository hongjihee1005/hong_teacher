"""「수학 원리 돋보기」 2학년 21화 — 눈금 사이에 있으면? '약' (2-1 4단원 길이 재기 6~7차시, 화 코드 2-1-4-e)

끝이 눈금과 딱 맞지 않을 때 → 가까운 눈금을 읽고 '약'을 붙여요(약 6 cm)
→ 0에 맞추지 않은 경우(약 4 cm) → 길이 어림하기(1 cm·10 cm 생각) → 어림하고 자로 확인 / 해 볼까요 2문제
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


class G2Ep21(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 21
    EP_TITLE = "눈금 사이에 있으면? '약'"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.between()
        self.which()
        self.estimate()
        self.check()
        self.practice()
        self.qa("해 볼까요? 2", "내 손가락 한 마디가 약 2 cm예요.\n손가락 마디로 5번이면 약 몇 cm일까요?", "약 몇 cm일까요?",
                "하나 더 해 볼까요? 내 손가락 한 마디가 약 2 센티미터예요. 손가락 마디로 5번 잰 길이는 약 몇 센티미터일까요?",
                f"2 cm씩 5번 → 약 {g('10 cm')}", f"약 {g('10 cm')}", "2, 4, 6, 8, 10. 약 10 센티미터예요. 몸의 길이를 알아 두면 어림할 때 도움이 돼요.",
                qsize=54, last=True)
        self.closing(f"끝이 눈금 사이에 있으면 {b('가까운 쪽 눈금')}을 읽고 {o('약')}을 붙여요\n어림한 뒤 자로 재어 확인해요",
                     next_preview="2학년 22화 · 무엇을 기준으로 나눌까?")
        self.wait(0.5)

    def between(self):
        self.section("눈금 사이에 있어요")
        r = ruler(10, 1.1, -5.5, -0.2, 30, 0.9)
        cr = bar(1.1 * 6.2, PURPLE, 0.45)
        cr.align_to([r.x(0), 0, 0], LEFT).set_y(r.top + 0.35)
        self.say("6과 7 사이", "막대의 끝이 6과 7 사이에 있어요. 길이를 어떻게 말할까요?")
        self.play(FadeIn(r), FadeIn(cr), run_time=0.7)
        ln = Line([r.x(6.2), r.top + 0.75, 0], [r.x(6.2), r.top - 0.3, 0], color=RED, stroke_width=4)
        self.play(Create(ln), run_time=0.4)
        t = M(f"6에 더 가까워요 → {g('약 6 cm')}", 60).move_to([0, -1.6, 0])
        self.say(f"{g('약 6 cm')}", "끝이 7보다 6에 더 가까워요. 이럴 때는 가까운 눈금의 수를 읽고 약을 붙여 약 6 센티미터라고 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def which(self):
        self.section("가까운 쪽은?")
        r = ruler(10, 1.1, -5.5, -0.2, 30, 0.9)
        cr = bar(1.1 * 4.8, ORANGE, 0.45)
        cr.align_to([r.x(1), 0, 0], LEFT).set_y(r.top + 0.35)
        self.say("1에서 시작", "이번에는 한쪽 끝이 1에, 다른 쪽 끝이 5와 6 사이에서 6에 가까워요.")
        self.play(FadeIn(r), FadeIn(cr), run_time=0.7)
        for k in range(5):
            seg = Line([r.x(1 + k), r.top + 0.75, 0], [r.x(min(2 + k, 5.8)), r.top + 0.75, 0], color=RED if k % 2 == 0 else ORANGE, stroke_width=10)
            self.play(Create(seg), run_time=0.25)
        t = M(f"1 cm가 5번쯤 → {g('약 5 cm')}", 60).move_to([0, -1.6, 0])
        self.say(f"{g('약 5 cm')}", "1에서 6 가까이까지 1 센티미터가 거의 5번이에요. 약 5 센티미터예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def estimate(self):
        self.section("길이 어림하기")
        t1 = M(f"어림: 자를 쓰지 않고 길이가 {b('얼마쯤')}인지 생각하기", 50).move_to([0, 1.6, 0])
        self.say("어림해요", "자로 재기 전에 길이가 얼마쯤 될지 생각해 보는 것을 어림이라고 해요.")
        self.play(FadeIn(t1), run_time=0.5)
        c1 = VGroup(Rectangle(width=0.35, height=0.35, stroke_color=INK, stroke_width=3), T("1 cm: 손톱 너비쯤", 40, INK)).arrange(RIGHT, buff=0.4)
        c2 = VGroup(bar(3.5, BLUE, 0.3), T("10 cm: 지우개 두 개쯤", 40, INK)).arrange(RIGHT, buff=0.4)
        grp = VGroup(c1, c2).arrange(DOWN, buff=0.5, aligned_edge=LEFT).move_to([0, 0.0, 0])
        self.say("기준이 되는 길이", "1 센티미터나 10 센티미터가 어느 정도인지 떠올리면 어림하기 쉬워요.")
        self.play(FadeIn(grp, lag_ratio=0.3), run_time=0.8)
        t2 = M(f"어림한 길이도 {o('약')}을 붙여 말해요", 50).move_to([0, -1.5, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def check(self):
        self.section("어림하고 재어 보기")
        hdr = VGroup(T("물건", 40, INK), T("어림한 길이", 40, INK), T("자로 잰 길이", 40, INK)).arrange(RIGHT, buff=1.2).move_to([0, 1.5, 0])
        r1 = VGroup(T("풀", 40, INK), T("약 8 cm", 40, BLUE), T("약 9 cm", 40, GREEN))
        r2 = VGroup(T("공책 짧은 쪽", 40, INK), T("약 20 cm", 40, BLUE), T("약 19 cm", 40, GREEN))
        for y, r in ((0.6, r1), (-0.3, r2)):
            for k in range(3):
                r[k].move_to([hdr[k].get_x(), y, 0])
        rows = VGroup(hdr, r1, r2)
        self.say("어림과 비교해요", "물건의 길이를 어림해 본 다음 자로 재어 확인해요. 어림한 길이와 자로 잰 길이가 비슷할수록 어림을 잘한 거예요.")
        self.play(FadeIn(rows[0]), run_time=0.4)
        self.play(FadeIn(rows[1]), run_time=0.5)
        self.play(FadeIn(rows[2]), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        r = ruler(10, 1.1, -5.5, 0.2, 30, 0.9)
        cr = bar(1.1 * 7.7, GREEN, 0.45)
        cr.align_to([r.x(0), 0, 0], LEFT).set_y(r.top + 0.35)
        q = M("색 테이프의 길이는 약 몇 cm일까요?", 56).move_to([0, -0.9, 0])
        self.say("약 몇 cm?", "해 볼까요? 색 테이프의 길이는 약 몇 센티미터일까요?")
        self.play(FadeIn(r), FadeIn(cr), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"7과 8 사이, 8에 가까워요 → 약 {g('8 cm')}", 58).move_to([0, -1.8, 0])
        self.say(f"약 {g('8 cm')}", "끝이 7과 8 사이에 있고 8에 더 가까워요. 약 8 센티미터예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)
