"""「수학 원리 돋보기」 1학년 13화 — 뺄셈은 언제 할까? (1-1 3단원 덧셈과 뺄셈 8차시, 화 코드 1-1-3-e)

덜어 내는 상황(제거: 풍선 5개 중 2개가 날아감) · 견주는 상황(비교: 우유 5개, 빵 3개 — 몇 개 더 많은지) → 둘 다 뺄셈
→ 뺄셈식 5 − 2 = 3 쓰기 → 읽기 두 가지('5 빼기 2는 3과 같습니다', '5와 2의 차는 3입니다') / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Circle, Create, Cross, Ellipse, FadeIn, FadeOut, Indicate, LaggedStart, Line, Rectangle,
                   RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot, dots


def balloon(c):
    bl = Ellipse(width=0.7, height=0.9, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=3)
    st = Line(bl.get_bottom(), bl.get_bottom() + DOWN * 1.0, color=SOFT, stroke_width=3)
    return VGroup(st, bl)


def milk():
    return RoundedRectangle(width=0.55, height=0.9, corner_radius=0.08, fill_color="#FFFFFF", fill_opacity=1, stroke_color=BLUE, stroke_width=4)


def bread():
    return RoundedRectangle(width=0.8, height=0.55, corner_radius=0.25, fill_color="#E3B26B", fill_opacity=1, stroke_color=INK, stroke_width=3)


class G1Ep13(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 13
    EP_TITLE = "뺄셈은 언제 할까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.take_away()
        self.compare()
        self.equation()
        self.read()
        self.practice()
        self.practice2()
        self.closing(f"{o('덜어 낼 때')}와 {o('견줄 때')} 뺄셈을 해요\n5 − 2 = 3 → 5 빼기 2는 3과 같습니다 · 5와 2의 차는 3",
                     next_preview="1학년 14화 · 뺄셈을 여러 방법으로")
        self.wait(0.5)

    def take_away(self):
        self.section("덜어 낼 때")
        bs = VGroup(*[balloon(c) for c in [RED, BLUE, GREEN, YELLOW, PURPLE]]).arrange(RIGHT, buff=0.45).move_to([0, 0.9, 0])
        self.say("풍선 5개", "풍선 5개를 들고 있어요.")
        self.play(FadeIn(bs, lag_ratio=0.1), run_time=0.8)
        self.say("2개가 날아갔어요", "바람이 불어서 풍선 2개가 날아갔어요. 남은 풍선은 몇 개일까요?")
        self.play(bs[3].animate.shift(UP * 2.4 + RIGHT * 2.0).set_opacity(0.15), bs[4].animate.shift(UP * 2.2 + RIGHT * 2.8).set_opacity(0.15), run_time=1.2)
        t = M(f"5개에서 2개를 {o('덜어 내면')} → {o('3개')} 남아요", 54).move_to([0, -1.6, 0])
        self.say(f"덜어 내면 {o('3개')}", "5개에서 2개가 없어지면 3개가 남아요. 덜어 내고 남은 것을 구할 때 뺄셈을 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def compare(self):
        self.section("견줄 때")
        ms = VGroup(*[milk() for _ in range(5)]).arrange(RIGHT, buff=0.5).move_to([0, 1.5, 0])
        br = VGroup(*[bread() for _ in range(3)])
        for k, x in enumerate(br):
            x.next_to(ms[k], DOWN, buff=0.7)
        lab1 = T("우유", 40, BLUE).next_to(ms, LEFT, buff=0.5)
        lab2 = T("빵", 40, INK).next_to(br, LEFT, buff=0.5).align_to(lab1, LEFT)
        self.say("우유 5개, 빵 3개", "간식으로 우유 5개와 빵 3개가 있어요. 우유는 빵보다 몇 개 더 많을까요?")
        self.play(FadeIn(lab1), FadeIn(ms, lag_ratio=0.1), FadeIn(lab2), FadeIn(br, lag_ratio=0.1), run_time=1.0)
        lines = VGroup(*[Line(ms[k].get_bottom(), br[k].get_top(), color=SOFT, stroke_width=3) for k in range(3)])
        self.play(Create(lines), run_time=0.6)
        extra = SurroundingRectangle(VGroup(ms[3], ms[4]), color=ORANGE, buff=0.12)
        t = M(f"짝 짓고 남은 우유 {o('2개')} → 우유가 {o('2개 더 많아요')}", 50).move_to([0, -1.6, 0])
        self.say(f"우유가 {o('2개')} 더 많아요", "하나씩 짝을 지으면 우유 2개가 남아요. 우유가 2개 더 많아요. 두 수를 견줄 때도 뺄셈을 해요.")
        self.play(Create(extra), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def equation(self):
        self.section("뺄셈식 쓰기")
        ds = dots(5, RED, cols=5, step=0.7, r=0.28).move_to([0, 1.6, 0])
        crosses = VGroup(*[Cross(ds[k], stroke_color=INK, stroke_width=5).scale(0.8) for k in (3, 4)])
        self.play(FadeIn(ds), run_time=0.5)
        self.play(Create(crosses), run_time=0.6)
        parts = VGroup(T("5", 120, INK), T("−", 110, INK), T("2", 120, ORANGE), T("=", 110, INK), T("3", 120, BLUE)).arrange(RIGHT, buff=0.45).move_to([0, -0.3, 0])
        self.say(f"5 {o('−')} 2 {o('=')} 3", "식으로 써 볼까요? 5에서 2를 빼면 3. 5 빼기 2는 3이라고 써요.")
        for p in parts:
            self.play(Write(p), run_time=0.45)
        lab = T("빼기", 34, SOFT).next_to(parts[1], DOWN, buff=0.25)
        self.say(f"{o('−')}는 빼기", "−는 빼기를 나타내는 기호예요.")
        self.play(FadeIn(lab), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("뺄셈식 읽기")
        eq = T("5 − 2 = 3", 120, INK).move_to([0, 1.3, 0])
        r1 = M(f"5 {o('빼기')} 2는 3과 {o('같습니다')}", 60).move_to([0, -0.2, 0])
        r2 = M(f"5와 2의 {g('차')}는 3입니다", 60).move_to([0, -1.3, 0])
        self.say("뺄셈식도 두 가지로 읽어요", "뺄셈식도 두 가지로 읽을 수 있어요.")
        self.play(FadeIn(eq), run_time=0.5)
        self.say("5 빼기 2는 3과 같습니다", "5 빼기 2는 3과 같습니다.")
        self.play(FadeIn(r1), run_time=0.5)
        self.say(f"5와 2의 {g('차')}는 3", "또는, 5와 2의 차는 3입니다. 빼서 나온 수를 차라고 해요.")
        self.play(FadeIn(r2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        bs = VGroup(*[balloon(c) for c in [RED, BLUE, GREEN, YELLOW, PURPLE, RED]]).arrange(RIGHT, buff=0.4).move_to([0, 1.2, 0])
        q = M(f"풍선 6개 중에서 4개가 터졌어요. 뺄셈식으로?", 52).move_to([0, -0.8, 0])
        self.say("뺄셈식으로 나타내면?", "해 볼까요? 풍선 6개 중에서 4개가 터졌어요. 남은 풍선의 수를 뺄셈식으로 나타내 보세요.")
        self.play(FadeIn(bs), FadeIn(q), run_time=0.7)
        self.play(*[bs[k].animate.set_opacity(0.15) for k in range(2, 6)], run_time=0.6)
        self.wait(0.4)
        self.pause_screen(5)
        self.settle()
        a = M(f"6 − 4 = {g('2')}", 90).move_to([0, -1.9, 0])
        self.say(f"6 − 4 = {g('2')}", "6 빼기 4는 2와 같습니다. 남은 풍선은 2개예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = T("8 − 3 = 5", 120, INK).move_to([0, 1.2, 0])
        q2 = M("이 뺄셈식을 두 가지로 읽어 보세요", 54).move_to([0, -0.2, 0])
        self.say("두 가지로 읽어 보세요", "하나 더 해 볼까요? 8 빼기 3은 5. 이 뺄셈식을 두 가지로 읽어 보세요.")
        self.play(FadeIn(q), FadeIn(q2), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"8 {o('빼기')} 3은 5와 같습니다\n8과 3의 {g('차')}는 5입니다", 54).move_to([0, -1.6, 0])
        self.say("빼기·차", "8 빼기 3은 5와 같습니다. 8과 3의 차는 5입니다.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
