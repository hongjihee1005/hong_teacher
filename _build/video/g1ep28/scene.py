"""「수학 원리 돋보기」 1학년 28화 — 99까지의 수 (1-2 1단원 100까지의 수 3~5차시, 화 코드 1-2-1-b)

10개씩 묶음 6개와 낱개 8개 → 68(육십팔, 예순여덟) → 낱개가 1개씩 늘 때(71, 72, 73)·묶음이 1개씩 늘 때(53, 63, 73)
→ 연결 모형 수 묻고 답하기 → 그림 속 수를 여러 방법으로 말하기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, tens_ones

TEN_N = {5: "쉰", 6: "예순", 7: "일흔", 8: "여든", 9: "아흔"}
TEN_S = {5: "오십", 6: "육십", 7: "칠십", 8: "팔십", 9: "구십"}
ONE_N = ["", "하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉"]
ONE_S = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"]


def reads(v):
    t, o_ = divmod(v, 10)
    return TEN_S[t] + ONE_S[o_], TEN_N[t] + ONE_N[o_]


class G1Ep28(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 28
    EP_TITLE = "99까지의 수"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.sixty_eight()
        self.ones_grow()
        self.tens_grow()
        self.ask_cubes()
        self.practice()
        self.practice2()
        self.closing(f"몇십몇은 {b('10개씩 묶음')}과 {o('낱개')}로 세어요\n68 → 육십팔, 예순여덟",
                     next_preview="1학년 29화 · 1만큼 더 큰 수, 1만큼 더 작은 수")
        self.wait(0.5)

    def sixty_eight(self):
        self.section("묶음과 낱개")
        grp = tens_ones(6, 8, h=2.2).move_to([-2.2, 0.8, 0])
        self.say("모두 몇 개일까요?", "10개씩 묶음 6개와 낱개 8개가 있어요. 모두 몇 개일까요?")
        self.play(FadeIn(grp[0], lag_ratio=0.2), FadeIn(grp[1], lag_ratio=0.2), run_time=1.0)
        n = T("68", 140, GREEN).move_to([3.8, 1.0, 0])
        r = M(f"{b('육십팔')}\n{o('예순여덟')}", 52).next_to(n, DOWN, buff=0.2)
        self.say(f"{g('68')}: 육십팔, 예순여덟", "10, 20, … 60, 그리고 61, 62 … 68. 모두 68개예요. 육십팔 또는 예순여덟이라고 읽어요.")
        self.play(Write(n), FadeIn(r), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ones_grow(self):
        self.section("낱개가 하나씩 늘면")
        cols = VGroup()
        for v in (71, 72, 73):
            cols.add(VGroup(tens_ones(7, v - 70, h=1.4).scale(0.75), T(str(v), 70, GREEN), T(reads(v)[1], 34, ORANGE)).arrange(DOWN, buff=0.2))
        cols.arrange(RIGHT, buff=1.0, aligned_edge=DOWN).move_to([0, 0.4, 0])
        self.say("낱개가 1개씩 늘어나면", "10개씩 묶음 7개는 그대로 두고 낱개를 하나씩 늘려 볼까요? 71, 72, 73.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cols], lag_ratio=0.4), run_time=1.6)
        t = M(f"낱개가 늘면 {o('뒤의 수')}가 1씩 커져요", 52).move_to([0, -1.9, 0])
        self.say("뒤의 수가 1씩 커져요", "낱개가 하나씩 늘면 뒤의 수가 1씩 커져요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def tens_grow(self):
        self.section("묶음이 하나씩 늘면")
        cols = VGroup()
        for v in (53, 63, 73):
            cols.add(VGroup(tens_ones(v // 10, 3, h=1.4).scale(0.7), T(str(v), 70, GREEN), T(reads(v)[1], 34, ORANGE)).arrange(DOWN, buff=0.2))
        cols.arrange(RIGHT, buff=0.9, aligned_edge=DOWN).move_to([0, 0.4, 0])
        self.say("묶음이 1개씩 늘어나면", "이번에는 낱개 3개는 그대로 두고 10개씩 묶음을 하나씩 늘려 볼까요? 53, 63, 73.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cols], lag_ratio=0.4), run_time=1.6)
        t = M(f"묶음이 늘면 {b('앞의 수')}가 1씩 커져요 (10씩 커져요)", 50).move_to([0, -1.9, 0])
        self.say("앞의 수가 1씩 커져요", "묶음이 하나씩 늘면 앞의 수가 1씩 커져요. 수는 10씩 커지는 거예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def ask_cubes(self):
        self.section("묻고 답하기")
        grp = tens_ones(5, 6, h=1.9).move_to([-2.6, 0.7, 0])
        q = M(f"친구: \"연결 모형이 몇 개야?\"", 48).move_to([2.8, 1.5, 0])
        a1 = M(f"나: \"10개씩 묶음 {b('5개')}, 낱개 {o('6개')}", 48).move_to([2.8, 0.6, 0])
        a2 = M(f"그래서 {g('56')}개야!\"", 48).move_to([2.8, -0.2, 0])
        self.say("친구와 묻고 답해요", "친구와 연결 모형의 수를 묻고 답해 볼까요? 친구가 몇 개냐고 물어요.")
        self.play(FadeIn(grp), FadeIn(q), run_time=0.7)
        self.say(f"묶음 5개, 낱개 6개 → {g('56')}", "10개씩 묶음 5개와 낱개 6개니까 56개라고 답해요. 오십육, 쉰여섯.")
        self.play(FadeIn(a1), run_time=0.5)
        self.play(FadeIn(a2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        grp = tens_ones(9, 4, h=1.8).move_to([0, 1.2, 0])
        q = M(f"모두 몇 개일까요? 두 가지로 읽어 보세요", 54).move_to([0, -0.6, 0])
        self.say("모두 몇 개?", "해 볼까요? 모두 몇 개인지 세어 보고 두 가지로 읽어 보세요.")
        self.play(FadeIn(grp), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 9개, 낱개 4개 → {g('94')} (구십사, 아흔넷)", 54).move_to([0, -1.7, 0])
        self.say(f"{g('94')}", "10개씩 묶음 9개와 낱개 4개, 94예요. 구십사 또는 아흔넷이라고 읽어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"{o('일흔다섯')}을 수로 쓰면?", 76).move_to([0, 1.0, 0])
        self.say("일흔다섯을 수로 쓰면?", "하나 더 해 볼까요? 일흔다섯을 수로 쓰면 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"일흔(70)과 다섯(5) → {g('75')}", 64).move_to([0, -1.0, 0])
        self.say(f"{g('75')}", "일흔은 70, 다섯은 5. 그래서 75예요. 7과 5를 나란히 써요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
