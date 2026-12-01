"""「수학 원리 돋보기」 1학년 27화 — 10개씩 묶어 세면 왜 편할까? (1-2 1단원 100까지의 수 2차시, 화 코드 1-2-1-a)

시장의 사과 하나씩 세기 vs 10개씩 묶어 세기(빠르고 틀리지 않음) → 10개씩 묶음 6·7·8·9개
→ 60(육십, 예순) · 70(칠십, 일흔) · 80(팔십, 여든) · 90(구십, 아흔) 쓰고 읽기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot, stick10

READ = {50: ("오십", "쉰"), 60: ("육십", "예순"), 70: ("칠십", "일흔"), 80: ("팔십", "여든"), 90: ("구십", "아흔")}


def bundles(k, h=1.6):
    return VGroup(*[stick10(BLUE, 0.26, h) for _ in range(k)]).arrange(RIGHT, buff=0.12)


class G1Ep27(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 27
    EP_TITLE = "10개씩 묶어 세면 왜 편할까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.market()
        self.bundle()
        self.tens()
        self.read()
        self.practice()
        self.practice2()
        self.closing(f"많은 수는 {b('10개씩 묶어')} 세면 빠르고 정확해요\n60 예순 · 70 일흔 · 80 여든 · 90 아흔",
                     next_preview="1학년 28화 · 99까지의 수")
        self.wait(0.5)

    def market(self):
        self.section("시장의 사과")
        import random
        rnd = random.Random(7)
        apples = VGroup(*[dot(RED, 0.18).move_to([rnd.uniform(-6.0, 6.0), rnd.uniform(-1.0, 2.2), 0]) for _ in range(60)])
        self.say("사과가 몇 개일까요?", "시장에 사과가 많이 있어요. 몇 개일까요? 하나씩 세면 너무 오래 걸리고 헷갈려요.")
        self.play(FadeIn(apples, lag_ratio=0.01), run_time=1.2)
        self.wait(0.8)
        t = M(f"하나씩 세면 {o('어디까지 셌는지')} 헷갈려요", 54).move_to([0, -1.9, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def bundle(self):
        self.section("10개씩 묶어 세기")
        bags = VGroup()
        for k in range(6):
            bag = RoundedRectangle(width=1.6, height=1.4, corner_radius=0.3, fill_color="#FFF1D6", fill_opacity=1, stroke_color=INK, stroke_width=4)
            ds = VGroup(*[dot(RED, 0.13) for _ in range(10)]).arrange_in_grid(rows=2, buff=0.08).move_to(bag)
            bags.add(VGroup(bag, ds))
        bags.arrange(RIGHT, buff=0.35).move_to([0, 0.9, 0])
        self.say("10개씩 봉지에 담아요", "사과를 10개씩 봉지에 담아 볼까요? 봉지가 6개 생겼어요.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in bags], lag_ratio=0.2), run_time=1.4)
        labs = VGroup(*[T(str(10 * (k + 1)), 44, BLUE).next_to(bags[k], DOWN, buff=0.25) for k in range(6)])
        self.say("10, 20, 30, 40, 50, 60", "이제 봉지를 10씩 세면 돼요. 10, 20, 30, 40, 50, 60.")
        self.play(LaggedStart(*[FadeIn(l) for l in labs], lag_ratio=0.3), run_time=1.6)
        t = M(f"10개씩 묶어 세면 {b('빠르고 정확해요')} → {g('60')}개", 52).move_to([0, -1.8, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def tens(self):
        self.section("60, 70, 80, 90")
        cols = VGroup()
        for k in (6, 7, 8, 9):
            cols.add(VGroup(bundles(k, 1.4), T(str(10 * k), 72, GREEN)).arrange(DOWN, buff=0.25))
        cols.arrange(RIGHT, buff=0.7, aligned_edge=DOWN).move_to([0, 0.5, 0])
        self.say("묶음이 하나씩 늘어나요", "10개씩 묶음이 6개면 60, 7개면 70, 8개면 80, 9개면 90이에요.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cols], lag_ratio=0.35), run_time=2.0)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("쓰고 읽기")
        rows = VGroup()
        for v in (60, 70, 80, 90):
            rows.add(VGroup(T(str(v), 90, GREEN), T(READ[v][0], 46, BLUE), T(READ[v][1], 46, ORANGE)).arrange(DOWN, buff=0.2))
        rows.arrange(RIGHT, buff=1.4).move_to([0, 0.5, 0])
        self.say("예순, 일흔, 여든, 아흔", "60은 육십 또는 예순, 70은 칠십 또는 일흔, 80은 팔십 또는 여든, 90은 구십 또는 아흔이라고 읽어요.")
        self.play(LaggedStart(*[FadeIn(r, shift=UP * 0.2) for r in rows], lag_ratio=0.3), run_time=1.6)
        for r in rows:
            self.play(Indicate(r[2], color=ORANGE, scale_factor=1.25), run_time=0.45)
        t = M(f"할머니는 {o('일흔')} 살 · 공책 {b('칠십')} 쪽", 50).move_to([0, -1.7, 0])
        self.say("나이는 일흔, 쪽수는 칠십", "나이를 말할 때는 일흔 살처럼, 쪽수나 번호는 칠십 쪽처럼 읽어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        bs = bundles(8, 1.8).move_to([0, 1.1, 0])
        q = M(f"모두 몇 개일까요? 두 가지로 읽어 보세요", 54).move_to([0, -0.6, 0])
        self.say("모두 몇 개?", "해 볼까요? 10개씩 묶음이 몇 개인지 세어 보고, 모두 몇 개인지 두 가지로 읽어 보세요.")
        self.play(FadeIn(bs), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 8개 → {g('80')} (팔십, 여든)", 60).move_to([0, -1.7, 0])
        self.say(f"{g('80')}", "10개씩 묶음 8개, 80이에요. 팔십 또는 여든이라고 읽어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"{o('아흔')}을 수로 쓰면?", 76).move_to([0, 1.0, 0])
        self.say("아흔을 수로 쓰면?", "하나 더 해 볼까요? 아흔을 수로 쓰면 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"아흔 = 구십 → {g('90')} (10개씩 묶음 9개)", 60).move_to([0, -1.0, 0])
        self.say(f"{g('90')}", "아흔은 구십, 90이에요. 10개씩 묶음이 9개인 수예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
