"""「수학 원리 돋보기」 1학년 17화 — 어느 것이 더 길까? (1-1 4단원 비교하기 2차시, 화 코드 1-1-4-a)

눈으로 보아 알 수 있는 길이 비교 → 헷갈릴 때는 한쪽 끝을 맞추어 대어 보기(직접 비교) → '더 길다 / 더 짧다'
→ 세 물건 비교: '가장 길다 / 가장 짧다' → 키 비교는 '더 크다 / 더 작다' → 길이 비교 놀이 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, DashedLine, FadeIn, FadeOut, Indicate, LaggedStart, Line, Rectangle, RoundedRectangle,
                   SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, kid


def stick(w, c, h=0.32):
    return RoundedRectangle(width=w, height=h, corner_radius=h / 2, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=3)


def pencil(w, c):
    body = Rectangle(width=w - 0.4, height=0.34, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=3)
    tip = VGroup(Line(body.get_corner(UP + RIGHT), body.get_right() + RIGHT * 0.4, color=INK, stroke_width=3),
                 Line(body.get_corner(DOWN + RIGHT), body.get_right() + RIGHT * 0.4, color=INK, stroke_width=3))
    return VGroup(body, tip)


class G1Ep17(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 17
    EP_TITLE = "어느 것이 더 길까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.eyes()
        self.align()
        self.three()
        self.height()
        self.game()
        self.practice()
        self.practice2()
        self.closing(f"길이는 {b('한쪽 끝을 맞추고')} 다른 쪽 끝을 봐요\n더 길다 · 더 짧다 / 가장 길다 · 가장 짧다",
                     next_preview="1학년 18화 · 어느 것이 더 무거울까?")
        self.wait(0.5)

    def eyes(self):
        self.section("눈으로 보기")
        a = pencil(6.0, ORANGE).move_to([0, 1.3, 0])
        c = pencil(2.6, BLUE).move_to([0, 0.0, 0])
        self.say("어느 연필이 더 길까요?", "주황 연필과 파랑 연필이 있어요. 어느 연필이 더 길까요?")
        self.play(FadeIn(a), FadeIn(c), run_time=0.7)
        t = M(f"주황 연필이 {b('더 길어요')} · 파랑 연필이 {o('더 짧아요')}", 52).move_to([0, -1.5, 0])
        self.say(f"{b('더 길다')}, {o('더 짧다')}", "차이가 크면 눈으로 보아도 알 수 있어요. 주황 연필이 더 길어요. 파랑 연필은 더 짧아요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def align(self):
        self.section("한쪽 끝을 맞추어 대어 보기")
        a = stick(4.6, GREEN).move_to([-1.6, 1.4, 0])
        c = stick(4.2, RED).move_to([0.9, 0.2, 0])
        self.say("비슷하면 헷갈려요", "이번에는 길이가 비슷한 막대 두 개예요. 눈으로 보면 헷갈려요.")
        self.play(FadeIn(a), FadeIn(c), run_time=0.6)
        self.wait(0.8)
        left = -3.0
        self.say("왼쪽 끝을 맞추어요", "이럴 때는 두 막대의 한쪽 끝을 똑같이 맞추어 대어 봐요.")
        self.play(a.animate.move_to([left + 2.3, 1.0, 0]), c.animate.move_to([left + 2.1, 0.4, 0]), run_time=1.0)
        guide = DashedLine([left, 1.6, 0], [left, -0.2, 0], color=SOFT, stroke_width=4)
        self.play(Create(guide), run_time=0.4)
        end = DashedLine([a.get_right()[0], 1.6, 0], [a.get_right()[0], -0.2, 0], color=GREEN, stroke_width=4)
        t = M(f"다른 쪽 끝이 더 많이 나온 {g('초록 막대')}가 더 길어요", 50).move_to([0, -1.5, 0])
        self.say(f"더 나온 쪽이 {b('더 길어요')}", "다른 쪽 끝을 보면 초록 막대가 더 많이 나와 있어요. 초록 막대가 더 길어요.")
        self.play(Create(end), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three(self):
        self.section("세 개 견주기")
        x0 = -4.5
        sticks = VGroup(stick(5.2, BLUE), stick(3.2, ORANGE), stick(7.4, GREEN)).arrange(DOWN, buff=0.45)
        for s in sticks:
            s.align_to([x0, 0, 0], LEFT)
        sticks.set_y(1.0)
        labs = VGroup(*[T(n, 40, INK).next_to(sticks[k], LEFT, buff=0.3) for k, n in enumerate(["가", "나", "다"])])
        self.say("세 막대를 견주어요", "끝을 맞추어 세 막대를 견주어 볼까요?")
        self.play(FadeIn(sticks, lag_ratio=0.2), FadeIn(labs), run_time=0.9)
        t1 = M(f"다가 {b('가장 길어요')}", 50).move_to([-2.8, -1.4, 0])
        t2 = M(f"나가 {o('가장 짧아요')}", 50).move_to([2.8, -1.4, 0])
        self.say(f"{b('가장 길다')}, {o('가장 짧다')}", "셋 가운데 다 막대가 가장 길어요. 나 막대가 가장 짧아요. 셋 이상을 견줄 때는 가장이라는 말을 써요.")
        self.play(Indicate(sticks[2], color=BLUE), FadeIn(t1), run_time=0.7)
        self.play(Indicate(sticks[1], color=ORANGE), FadeIn(t2), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def height(self):
        self.section("키 견주기")
        floor = Line([-4, -1.2, 0], [4, -1.2, 0], color=SOFT, stroke_width=5)
        k1 = kid(BLUE, 2.2).move_to([-1.4, -1.2, 0], aligned_edge=DOWN)
        k2 = kid(RED, 1.7).move_to([1.4, -1.2, 0], aligned_edge=DOWN)
        self.say("키는 발을 바닥에 맞추고 견주어요", "친구 두 명의 키를 견주어 볼까요? 두 친구 모두 바닥에 발을 맞추고 서요.")
        self.play(Create(floor), FadeIn(k1), FadeIn(k2), run_time=0.8)
        top = DashedLine([-3, k1.get_top()[1], 0], [3, k1.get_top()[1], 0], color=BLUE, stroke_width=4)
        t = M(f"키는 {b('더 크다')} · {o('더 작다')}로 말해요", 50).move_to([0, 2.4, 0])
        self.say(f"키는 {b('더 크다')}, {o('더 작다')}", "파란 옷 친구가 키가 더 커요. 빨간 옷 친구는 키가 더 작아요. 키나 높이는 크다, 작다, 높다, 낮다로 말해요.")
        self.play(Create(top), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("길이 비교 놀이")
        rule = M(f"내 연필보다 {b('더 긴 것')}을 교실에서 찾아요!", 54).move_to([0, 1.8, 0])
        mine = pencil(3.0, YELLOW).move_to([-4.0, 0.2, 0])
        found = VGroup(stick(4.4, GREEN), stick(5.6, PURPLE)).arrange(DOWN, buff=0.4).move_to([1.6, 0.2, 0])
        labs = VGroup(T("색연필", 36, INK).next_to(found[0], RIGHT, buff=0.3), T("자", 36, INK).next_to(found[1], RIGHT, buff=0.3))
        self.say("내 연필보다 긴 것 찾기", "길이 비교 놀이를 해 볼까요? 내 연필보다 더 긴 물건을 교실에서 찾아 끝을 맞추어 대어 보는 거예요.")
        self.play(FadeIn(rule), FadeIn(mine), run_time=0.6)
        self.play(FadeIn(found, lag_ratio=0.3), FadeIn(labs), run_time=0.8)
        self.say("끝을 맞추어 확인해요", "찾은 물건은 꼭 끝을 맞추어 대어 보고, 정말 더 긴지 확인해요.")
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        x0 = -3.5
        ss = VGroup(stick(4.0, BLUE), stick(6.0, ORANGE)).arrange(DOWN, buff=0.5)
        for s in ss:
            s.align_to([x0, 0, 0], LEFT)
        ss.set_y(1.2)
        labs = VGroup(T("파랑", 38, BLUE).next_to(ss[0], LEFT, buff=0.3), T("주황", 38, ORANGE).next_to(ss[1], LEFT, buff=0.3))
        q = M(f"어느 줄이 {o('더 짧을까요')}?", 60).move_to([0, -0.6, 0])
        self.say("어느 줄이 더 짧을까요?", "해 볼까요? 왼쪽 끝을 맞춘 두 줄이 있어요. 어느 줄이 더 짧을까요?")
        self.play(FadeIn(ss), FadeIn(labs), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"오른쪽 끝이 덜 나온 {b('파랑 줄')}이 더 짧아요", 54).move_to([0, -1.8, 0])
        self.say(f"{b('파랑 줄')}", "끝을 맞추었을 때 덜 나온 파랑 줄이 더 짧아요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        bad = VGroup(stick(5.0, GREEN).move_to([0.6, 1.4, 0]), stick(4.0, RED).move_to([-0.6, 0.6, 0]))
        q = M(f"이렇게 놓고 견주면 될까요?", 60).move_to([0, -0.6, 0])
        self.say("이렇게 견주면 될까요?", "하나 더 해 볼까요? 두 막대를 이렇게 놓고 길이를 견주어도 될까요?")
        self.play(FadeIn(bad), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"안 돼요. {b('한쪽 끝을 맞춘 뒤')} 견주어야 해요", 54).move_to([0, -1.8, 0])
        self.say("끝을 맞추어야 해요", "끝이 맞지 않으면 바르게 견줄 수 없어요. 한쪽 끝을 맞춘 뒤 다른 쪽 끝을 견주어야 해요.")
        self.play(FadeIn(a), bad[0].animate.align_to(bad[1], LEFT), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
