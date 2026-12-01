"""「수학 원리 돋보기」 2학년 19화 — 왜 같은 단위가 필요할까? (2-1 4단원 길이 재기 4차시, 화 코드 2-1-4-c)

같은 책상을 선생님 뼘 4번, 지수 뼘 6번 → 사람마다 뼘이 달라 길이를 바르게 말할 수 없어요
→ 모두가 같은 길이로 약속한 단위 1 cm(1 센티미터) → 1 cm가 몇 번이면 몇 cm / 해 볼까요 2문제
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


def span(w, col):
    from manim import ArcBetweenPoints
    return ArcBetweenPoints([0, 0, 0], [w, 0, 0], angle=-1.2, color=col, stroke_width=6)


class G2Ep19(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 19
    EP_TITLE = "왜 같은 단위가 필요할까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.different()
        self.promise()
        self.count_cm()
        self.qa("해 볼까요?", "1 cm가 7번인 길이는?", "1 cm가 7번이면?", "해 볼까요? 1 센티미터가 7번인 길이는 얼마일까요?",
                f"{g('7 cm')} (7 센티미터)", f"{g('7 cm')}", "1 센티미터가 7번이면 7 센티미터예요.", qsize=80)
        self.qa("해 볼까요? 2", "민호는 연필 길이를 '뼘으로 1번'이라고,\n서아는 '12 cm'라고 말했어요.\n누구의 말이 정확할까요?", "누구의 말이 정확할까요?",
                "하나 더 해 볼까요? 민호는 연필 길이를 뼘으로 1번이라고 했고, 서아는 12 센티미터라고 했어요. 누구의 말이 더 정확할까요?",
                f"모두가 같은 단위를 쓰는 {g('서아')}", f"{g('서아')}", "뼘은 사람마다 달라서 듣는 사람이 정확한 길이를 알 수 없어요. 센티미터로 말한 서아의 말이 정확해요.",
                qsize=50, ay=-1.5, last=True)
        self.closing(f"사람마다 뼘이 달라서 {b('같은 단위')}가 필요해요\n1 cm가 몇 번인지 세어 길이를 말해요",
                     next_preview="2학년 20화 · 자로 길이 재기")
        self.wait(0.5)

    def different(self):
        self.section("같은 책상, 다른 결과")
        d1 = Rectangle(width=8.4, height=0.5, fill_color="#C9965F", fill_opacity=1, stroke_color=INK, stroke_width=4).move_to([-0.9, 1.5, 0])
        d2 = d1.copy().move_to([-0.9, -0.3, 0])
        self.play(FadeIn(d1), FadeIn(d2), run_time=0.5)
        self.say("선생님 뼘으로 4번", "같은 책상을 선생님과 지수가 뼘으로 재었어요. 선생님은 4번이에요.")
        for k in range(4):
            s = span(2.1, BLUE).move_to([-4.05 + 2.1 * k, 2.0, 0])
            self.play(Create(s), run_time=0.25)
        self.play(FadeIn(T("선생님: 4번", 36, BLUE).move_to([5.6, 1.5, 0])), run_time=0.3)
        self.say("지수 뼘으로 6번", "지수는 6번이에요. 같은 책상인데 왜 다를까요?")
        for k in range(6):
            s = span(1.4, ORANGE).move_to([-4.4 + 1.4 * k, 0.2, 0])
            self.play(Create(s), run_time=0.22)
        self.play(FadeIn(T("지수: 6번", 36, ORANGE).move_to([5.6, -0.3, 0])), run_time=0.3)
        t = M(f"사람마다 {o('뼘의 길이')}가 달라요", 56).move_to([0, -1.5, 0])
        self.say("뼘의 길이가 달라요", "선생님의 뼘이 지수의 뼘보다 길기 때문이에요. 이렇게 재면 다른 사람에게 길이를 정확하게 알려 줄 수 없어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def promise(self):
        self.section("1 cm 약속하기")
        seg = Line([-1.5, 1.0, 0], [1.5, 1.0, 0], color=INK, stroke_width=4)
        cm = VGroup(Line([-0.6, 0.85, 0], [-0.6, 1.15, 0], color=INK, stroke_width=4), Line([0.6, 0.85, 0], [0.6, 1.15, 0], color=INK, stroke_width=4),
                    Line([-0.6, 1.0, 0], [0.6, 1.0, 0], color=RED, stroke_width=10))
        self.say("모두 같은 길이", "그래서 사람들은 누가 재어도 똑같은 길이를 단위로 쓰기로 약속했어요. 바로 이 길이예요.")
        self.play(FadeIn(seg), Create(cm), run_time=0.8)
        t1 = M(f"쓰기 {g('1 cm')} · 읽기 {g('1 센티미터')}", 70).move_to([0, -0.4, 0])
        self.say(f"{g('1 cm')}, 1 센티미터", "이 길이를 1 센티미터라고 하고, 1 씨엠이라고 써요.")
        self.play(FadeIn(t1), run_time=0.6)
        t2 = M("화면 속 길이는 실제와 다를 수 있어요 · 자의 작은 칸 하나가 1 cm", 38).move_to([0, -1.5, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def count_cm(self):
        self.section("1 cm가 몇 번?")
        u = 1.0
        segs = VGroup(*[Rectangle(width=u, height=0.45, fill_color=BLUE if k % 2 == 0 else "#9CC3F0", fill_opacity=0.9, stroke_color=INK, stroke_width=2) for k in range(5)]).arrange(RIGHT, buff=0).move_to([0, 1.2, 0])
        self.say("1 cm가 5번", "이 막대는 1 센티미터가 몇 번일까요? 하나, 둘, 셋, 넷, 다섯. 1 센티미터가 5번이에요.")
        for k, s in enumerate(segs):
            self.play(FadeIn(s), FadeIn(T(str(k + 1), 32, INK).next_to(s, UP, buff=0.1)), run_time=0.3)
        t = M(f"1 cm가 5번 → {g('5 cm')} (5 센티미터)", 62).move_to([0, -0.5, 0])
        self.say(f"{g('5 cm')}", "1 센티미터가 5번이면 5 센티미터라고 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
