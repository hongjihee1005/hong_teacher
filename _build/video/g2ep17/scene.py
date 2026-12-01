"""「수학 원리 돋보기」 2학년 17화 — 맞대지 않고 길이를 비교하려면? (2-1 4단원 길이 재기 2차시, 화 코드 2-1-4-a)

맞대어 비교(연필 두 자루) → 옮길 수 없는 것(창문 가로와 칠판 세로)은? → 종이띠·끈에 길이를 옮겨 비교
→ '~보다 더 길다/짧다'로 말하기 / 해 볼까요 2문제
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


class G2Ep17(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 17
    EP_TITLE = "맞대지 않고 길이를 비교하려면?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.direct()
        self.problem()
        self.strip()
        self.say_it()
        self.practice()
        self.qa("해 볼까요? 2", "끈으로 문의 폭과 사물함의 높이를 재었더니\n문의 끈이 더 짧았어요. 어느 것이 더 길까요?", "어느 것이 더 길까요?",
                "하나 더 해 볼까요? 끈으로 문의 폭과 사물함의 높이를 재었더니 문의 폭을 잰 끈이 더 짧았어요. 어느 것이 더 길까요?",
                f"{g('사물함의 높이')}가 더 길어요", "사물함의 높이", "끈의 길이가 곧 물건의 길이예요. 문의 폭이 더 짧으니까 사물함의 높이가 더 길어요.",
                qsize=50, asize=62, last=True)
        self.closing(f"맞대어 비교할 수 없으면 {b('종이띠나 끈')}에 길이를 옮겨 비교해요\n'~보다 더 길다', '~보다 더 짧다'로 말해요",
                     next_preview="2학년 18화 · 뼘과 클립으로 재기")
        self.wait(0.5)

    def direct(self):
        self.section("맞대어 비교하기")
        p1 = bar(4.6, BLUE, 0.35).move_to([0, 1.4, 0])
        p2 = bar(3.6, ORANGE, 0.35).move_to([0.5, 0.4, 0])
        self.say("연필 두 자루", "연필 두 자루의 길이는 어떻게 비교할까요? 한쪽 끝을 맞추어 나란히 놓으면 돼요.")
        self.play(FadeIn(p1), FadeIn(p2), run_time=0.6)
        self.play(p2.animate.align_to(p1, LEFT), run_time=0.7)
        t = M(f"{b('파란 연필')}이 더 길어요", 56).move_to([0, -1.0, 0])
        self.say("끝을 맞추어요", "끝을 맞추고 다른 쪽 끝을 보면 파란 연필이 더 길어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def problem(self):
        self.section("옮길 수 없다면?")
        win = VGroup(Rectangle(width=3.2, height=2.0, fill_color="#BFE3F5", fill_opacity=1, stroke_color=INK, stroke_width=5),
                     Line([0, -1.0, 0], [0, 1.0, 0], color=INK, stroke_width=4)).move_to([-3.4, 0.8, 0])
        board = Rectangle(width=2.0, height=2.8, fill_color="#2F5D50", fill_opacity=1, stroke_color="#8B5A2B", stroke_width=8).move_to([3.0, 0.8, 0])
        l1 = T("창문의 가로", 38, INK).next_to(win, DOWN, buff=0.3)
        l2 = T("게시판의 세로", 38, INK).next_to(board, DOWN, buff=0.3)
        self.say("벽에 붙어 있어요", "창문의 가로와 게시판의 세로는 어느 쪽이 더 길까요? 벽에 붙어 있어서 옮겨서 맞대 볼 수가 없어요.")
        self.play(FadeIn(win), FadeIn(board), FadeIn(l1), FadeIn(l2), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def strip(self):
        self.section("종이띠에 옮기기")
        win = Rectangle(width=3.2, height=2.0, fill_color="#BFE3F5", fill_opacity=1, stroke_color=INK, stroke_width=5).move_to([-3.4, 1.2, 0])
        board = Rectangle(width=2.0, height=2.8, fill_color="#2F5D50", fill_opacity=1, stroke_color="#8B5A2B", stroke_width=8).move_to([3.0, 1.0, 0])
        self.add(win, board)
        s1 = bar(3.2, YELLOW, 0.3).next_to(win, DOWN, buff=0.15)
        s2 = bar(2.8, GREEN, 0.3).rotate(PI / 2).next_to(board, LEFT, buff=0.15)
        self.say("종이띠를 대고 자르기", "종이띠를 창문의 가로에 대고 길이만큼 표시해 잘라요. 게시판의 세로에도 다른 종이띠를 대고 잘라요.")
        self.play(FadeIn(s1), run_time=0.6)
        self.play(FadeIn(s2), run_time=0.6)
        self.play(s1.animate.move_to([0, -0.6, 0]).align_to([-1.6, 0, 0], LEFT), s2.animate.rotate(-PI / 2).move_to([0, -1.2, 0]).align_to([-1.6, 0, 0], LEFT), run_time=1.0)
        t = M(f"종이띠끼리 맞대면 → {g('창문의 가로')}가 더 길어요", 46).move_to([0, -2.0, 0])
        self.say("종이띠끼리 맞대요", "자른 두 종이띠를 끝을 맞추어 비교하면 노란 띠가 더 길어요. 창문의 가로가 더 길어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def say_it(self):
        self.section("길이를 말로 나타내기")
        t1 = M(f"창문의 가로는 게시판의 세로보다 {b('더 길어요')}", 54).move_to([0, 1.2, 0])
        t2 = M(f"게시판의 세로는 창문의 가로보다 {o('더 짧아요')}", 54).move_to([0, 0.0, 0])
        self.say("더 길다, 더 짧다", "비교한 결과를 말로 나타내 볼까요? 창문의 가로는 게시판의 세로보다 더 길어요. 게시판의 세로는 창문의 가로보다 더 짧아요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M("끈, 털실, 막대로도 길이를 옮길 수 있어요", 46).move_to([0, -1.3, 0])
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        a = bar(4.4, BLUE, 0.4)
        c = bar(5.0, ORANGE, 0.4)
        d = bar(3.6, GREEN, 0.4)
        grp = VGroup(a, c, d).arrange(DOWN, buff=0.35, aligned_edge=LEFT).move_to([0, 1.2, 0])
        labs = VGroup(T("책상", 34, INK), T("의자", 34, INK), T("사물함", 34, INK))
        for k in range(3):
            labs[k].next_to(grp[k], LEFT, buff=0.3)
        q = M("길이를 옮긴 종이띠예요. 가장 긴 것은?", 54).move_to([0, -0.6, 0])
        self.say("가장 긴 것은?", "해 볼까요? 책상, 의자, 사물함의 길이를 종이띠에 옮겼어요. 가장 긴 것은 무엇일까요?")
        self.play(FadeIn(grp), FadeIn(labs), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a_ = M(f"끝이 가장 멀리 나간 {g('의자')}", 58).move_to([0, -1.6, 0])
        self.say(f"{g('의자')}", "왼쪽 끝이 맞추어져 있으니 오른쪽 끝이 가장 멀리 나간 종이띠가 가장 길어요. 의자예요.")
        self.play(FadeIn(a_), Indicate(c, color=GREEN), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
