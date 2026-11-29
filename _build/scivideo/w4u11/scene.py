"""「과학 낱말 사전」 4학년 1학기 1단원 — 자석의 이용 (낱말 7개: 자석에 붙는 물체, 끌어당기는 힘, 자석의 극, N극과 S극,
밀어 내는 힘(같은 극·다른 극), 나침반, 자석을 이용한 물건)

바탕: grade4/science/sem1/u1-1 ~ u1-7.html (원본 grade4/science/_build_tb/src/u1-*.html)
  자석에 붙는 물체(u1-1 한눈에 쏙 '자석에 붙는 물체는 철로 만들어졌습니다', 정답 확인 '종이, 플라스틱, 나무, 고무, 알루미늄 …',
    형성 평가 철 캔·철로 만든 못, 생각+ 가위는 철로 만든 부분만),
  끌어당기는 힘(u1-2 한눈에 쏙 '자석과 철로 만든 물체 사이에는 서로 끌어당기는 힘이 작용합니다', 정답 확인 '약간 떨어져 있어도 …
    플라스틱이나 종이처럼 자석에 붙지 않는 물체가 사이에 있어도 작용해요', 도입 자석 낚싯대·물고기 입의 철),
  자석의 극(u1-3 '자석에서 철로 만든 물체가 가장 많이 붙는 부분을 자석의 극', '막대자석과 둥근기둥 모양 자석의 극은 양쪽 끝부분'),
  N극과 S극(u1-3 정답 확인 '자석의 극은 각각 N극과 S극으로 나타내요', '하나의 자석에는 극이 두 개 — N극과 S극'),
  밀어 내는 힘(u1-4 한눈에 쏙 '같은 극끼리 가까이 하면 서로 밀어 내는 힘 … 다른 극끼리 … 끌어당기는 힘', 도입 고리 자석이 떠 있음),
  나침반(u1-5 한눈에 쏙 '나침반 바늘은 자석으로 만들어졌습니다', 사용법 '바늘의 N극(빨간색 부분)이 가리키는 방향이 북쪽',
    확인 'S극을 가까이 하면 빨간색 부분은 막대자석 쪽'),
  자석을 이용한 물건(u1-6 정답 확인 '우리는 일상생활에서 자석을 다양하게 이용합니다', 가방 자석 단추·철 클립 통,
    u1-7 어항 청소 도구 '어항 밖의 자석과 스펀지 속 자석 … 서로 다른 극끼리 마주 보아 끌어당기는 힘',
    '직접 손을 대지 않고 물체를 움직일 수 있어요').
실제 그림: photos/w4u11/ (WANT.md)
미리보기: MEDIA=media_p/w4u11 ./render.sh w4u11 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w4u11
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, PI, RIGHT, UP, Create, FadeIn, FadeOut, GrowArrow, Indicate, Rotate, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s4u11 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

# 그림 위 자리(원본 1920×1080 픽셀) — 그림을 열어 보고 맞춤
P = {
    "clips_l": (330, 560), "clips_r": (1590, 560), "mag_mid": (960, 500),
    "fridge_mag": (1030, 864),
    "fish_clip": (955, 450),
    "compass_red": (944, 400),
    "aq_out": (900, 540), "aq_in": (1050, 540),
}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


class W4U11(WordScene):
    GRADE, SEM = 4, 1
    UNIT = 1
    EP_TITLE = "자석의 이용"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["자석에 붙는 물체", "끌어당기는 힘", "자석의 극", "N극과 S극", "밀어 내는 힘", "나침반",
                    "자석을 이용한 물건"],
                   "오늘은 자석의 이용 단원의 낱말 일곱 개를 배워요. 자석에 붙는 물체, 끌어당기는 힘, 자석의 극, "
                   "N극과 S극, 밀어 내는 힘, 나침반, 자석을 이용한 물건이에요.", per_row=3)
        self.w_iron()
        self.w_pull()
        self.w_pole()
        self.w_ns()
        self.w_push()
        self.w_compass()
        self.w_use()
        self.quiz([
            (["자석에 붙는 물체는", "( ? )(으)로 만들어졌어요"], "ㅊ", "철",
             "자석에 붙는 물체는 무엇으로 만들어졌을까요?", "정답은 철이에요. 철로 만들어진 물체는 자석에 붙어요."),
            (["자석에서 철로 만든 물체가", "가장 많이 붙는 곳"], "ㄱ", "극",
             "자석에서 철로 만든 물체가 가장 많이 붙는 곳을 무엇이라고 할까요?", "정답은 극이에요. 자석의 극이에요."),
            (["같은 극끼리 가까이 하면", "서로 ( ? ) 내는 힘이 작용해요"], "ㅁㅇ", "밀어",
             "같은 극끼리 가까이 하면 서로 어떤 힘이 작용할까요?", "정답은 밀어 내는 힘이에요. 다른 극끼리는 끌어당겨요."),
            (["나침반 바늘은", "( ? )(으)로 만들어졌어요"], "ㅈㅅ", "자석",
             "나침반 바늘은 무엇으로 만들어졌을까요?", "정답은 자석이에요. 나침반 바늘은 자석으로 만들어졌어요."),
        ])
        self.closing(f"자석은 {o('철')}을 끌어당기고,\n{o('같은 극')}끼리 밀어 내고 {b_('다른 극')}끼리 끌어당겨요",
                     next_preview="과학 낱말 사전 4학년 · 물의 상태 변화")
        self.wait(0.5)

    # ── 1. 자석에 붙는 물체 ──
    def w_iron(self):
        self.word_intro(1, "자석에 붙는 물체", ["철로 만들어진 물체는 자석에 붙어요"],
                        "첫 번째 낱말은 자석에 붙는 물체예요. 자석에 붙는 물체.",
                        "철로 만들어진 물체는 자석에 붙어요.", head_size=52)
        ph = F.photo("w4u11/fridge", height=4.5).move_to([0, 0.05, 0])
        self.say("냉장고 문에 자석 장식품이 붙어요", "냉장고 문에 자석 장식품이 붙어 있어요. 냉장고 문이 철로 만들어졌기 때문이에요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["fridge_mag"], "자석 장식품", to=(2.2, 0.9))
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        c1 = text_card([g("자석에 붙어요"), "철 캔", "철로 만든 못", "철 클립"], size=36, w=5.4)
        c2 = text_card([r_("자석에 붙지 않아요"), "종이 · 플라스틱 · 나무", "고무 · 알루미늄"], size=36, w=5.4)
        VGroup(c1, c2).arrange(RIGHT, buff=0.6).move_to([0, 0.1, 0])
        self.say(f"{g('철')}로 만든 물체만 자석에 붙어요",
                 "철 캔, 철로 만든 못, 철 클립은 자석에 붙어요. 종이, 플라스틱, 나무, 고무, 알루미늄으로 만들어진 물체는 자석에 붙지 않아요.")
        self.play(FadeIn(c1, shift=UP * 0.2), FadeIn(c2, shift=UP * 0.2), run_time=0.8)
        self.settle()
        self.say("가위는 철로 만든 부분만 붙어요", "가위처럼 여러 가지 물질로 만든 물체는 철로 만든 부분만 자석에 붙어요.")
        self.settle()
        self.repeat("자석에 붙는 물체")

    # ── 2. 끌어당기는 힘 ──
    def w_pull(self):
        self.word_intro(2, "끌어당기는 힘", ["자석과 철로 만든 물체 사이에는", "서로 끌어당기는 힘이 작용해요"],
                        "두 번째 낱말은 끌어당기는 힘이에요. 끌어당기는 힘.",
                        "자석과 철로 만든 물체 사이에는 서로 끌어당기는 힘이 작용해요.",
                        sub_mean=f"자석과 철 사이에는 서로 {o('끌어당기는 힘')}", head_size=52)
        ph = F.photo("w4u11/fishing", height=4.5).move_to([0, 0.05, 0])
        self.say("자석 낚싯대로 물고기를 낚아요", "자석 낚싯대로 장난감 물고기를 낚아요. 물고기 입에 철로 만든 부분이 있어서 자석에 끌려 올라와요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["fish_clip"], "철로 만든 부분", to=(3.0, 0.5))
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        # 떨어져 있어도 · 종이가 사이에 있어도
        mag = K.bar_magnet("N", w=2.6, h=0.62).move_to([-3.3, 0.8, 0])
        cl = K.clip().scale(0.9).move_to([-0.6, 0.8, 0])
        self.say(f"{o('약간 떨어져 있어도')} 끌어당겨요", "자석을 철 클립에 가까이 하면, 닿기 전에 클립이 자석 쪽으로 끌려와 붙어요. 약간 떨어져 있어도 끌어당겨요.")
        self.play(FadeIn(mag), FadeIn(cl), run_time=0.5)
        self.play(mag.animate.shift(RIGHT * 0.9), run_time=0.8)
        self.play(cl.animate.move_to([mag.get_right()[0] + 0.5, 0.8, 0]), run_time=0.35)
        self.settle()
        mag2 = K.bar_magnet("N", w=2.6, h=0.62).move_to([1.9, -0.9, 0])
        paper = K.plate("paper", w=0.12, h=1.3).move_to([3.35, -0.9, 0])
        cl2 = K.clip().scale(0.9).move_to([4.05, -0.9, 0])
        self.say(f"{o('종이')}가 사이에 있어도 끌어당겨요",
                 "플라스틱이나 종이처럼 자석에 붙지 않는 물체가 사이에 있어도 서로 끌어당겨요.")
        self.play(FadeIn(mag2), FadeIn(paper), FadeIn(cl2), run_time=0.5)
        self.play(Indicate(cl2, color=ORANGE), run_time=0.8)
        self.settle()
        self.say(f"철도 자석을 끌어당겨요 — {o('서로')} 끌어당겨요",
                 "철로 만든 물체도 자석을 끌어당겨요. 자석과 철은 서로 끌어당겨요.")
        self.settle()
        self.repeat("끌어당기는 힘")

    # ── 3. 자석의 극 ──
    def w_pole(self):
        self.word_intro(3, "자석의 극", ["자석에서 철로 만든 물체가", "가장 많이 붙는 부분"],
                        "세 번째 낱말은 자석의 극이에요. 자석의 극.",
                        "자석에서 철로 만든 물체가 가장 많이 붙는 부분을 자석의 극이라고 해요.",
                        sub_mean=f"철로 만든 물체가 {o('가장 많이 붙는 부분')}")
        ph = F.photo("w4u11/magnet_clips", height=4.5).move_to([0, 0.05, 0])
        self.say("막대자석에 철 클립을 붙여 봐요", "막대자석에 철 클립을 붙여 봤어요. 어디에 가장 많이 붙었나요?")
        self.play(FadeIn(ph), run_time=0.6)
        r1 = F.ring(ph, P["clips_l"], r=0.75)
        r2 = F.ring(ph, P["clips_r"], r=0.75)
        a, t = F.callout(ph, P["mag_mid"], "가운데는 거의 안 붙어요", to=(0.0, -1.55), size=32, color=BLUE)
        self.say(f"{o('양쪽 끝부분')}에 가장 많이 붙어요 — 이곳이 {o('극')}",
                 "양쪽 끝부분에 가장 많이 붙었어요. 이곳이 자석의 극이에요. 막대자석과 둥근기둥 모양 자석의 극은 양쪽 끝부분이에요.")
        self.play(Create(r1), Create(r2), run_time=0.7)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        self.repeat("자석의 극")

    # ── 4. N극과 S극 ──
    def w_ns(self):
        self.word_intro(4, "N극과 S극", ["자석의 극은 각각", "N극과 S극으로 나타내요"],
                        "네 번째 낱말은 N극과 S극이에요. N극과 S극.",
                        "자석의 극은 각각 N극과 S극으로 나타내요.")
        mag = K.bar_magnet("N", w=6.0, h=1.3, size=64).move_to([0, 0.6, 0])
        self.say("막대자석의 한쪽 끝은 N극, 다른 쪽 끝은 S극", "막대자석의 한쪽 끝은 N극, 다른 쪽 끝은 S극이에요.")
        self.play(FadeIn(mag, scale=0.9), run_time=0.7)
        tn = T("N극", 46, K.NC).next_to(mag, DOWN, buff=0.35).align_to(mag, LEFT).shift(RIGHT * 0.6)
        ts = T("S극", 46, K.SC).next_to(mag, DOWN, buff=0.35).align_to(mag, RIGHT).shift(LEFT * 0.6)
        self.play(FadeIn(tn), FadeIn(ts), run_time=0.5)
        self.settle()
        nt = text_card([f"하나의 자석에는 극이 {o('두 개')} — N극과 S극"], size=38).move_to([0, -1.95, 0])
        self.say(f"하나의 자석에는 극이 {o('두 개')}", "하나의 자석에는 극이 두 개 있어요. N극과 S극이에요. 양쪽 끝이 모두 N극인 것이 아니에요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("N극과 S극")

    # ── 5. 밀어 내는 힘 (같은 극 · 다른 극) ──
    def w_push(self):
        self.word_intro(5, "밀어 내는 힘", ["자석과 자석을 같은 극끼리 가까이 하면", "서로 밀어 내는 힘이 작용해요"],
                        "다섯 번째 낱말은 밀어 내는 힘이에요. 밀어 내는 힘.",
                        "자석과 자석을 같은 극끼리 가까이 하면 서로 밀어 내는 힘이 작용해요.",
                        sub_mean=f"{o('같은 극')}끼리 가까이 하면 서로 {o('밀어 내요')}", head_size=52)
        self.section("견주어 봐요")
        l1 = T("같은 극끼리", 36, ORANGE).move_to([-5.35, 1.15, 0])
        a1 = K.bar_magnet("S", w=2.4, h=0.56).move_to([-0.95, 1.15, 0])   # S N
        b1 = K.bar_magnet("N", w=2.4, h=0.56).move_to([2.15, 1.15, 0])    # N S
        l2 = T("다른 극끼리", 36, BLUE).move_to([-5.35, -0.75, 0])
        a2 = K.bar_magnet("S", w=2.4, h=0.56).move_to([-1.15, -0.75, 0])  # S N
        b2 = K.bar_magnet("S", w=2.4, h=0.56).move_to([2.35, -0.75, 0])   # S N
        self.say(f"N극과 N극: {o('밀어 내요')}", "N극과 N극처럼 같은 극끼리 가까이 하면 서로 밀어 내요.")
        self.play(FadeIn(l1), FadeIn(a1), FadeIn(b1), run_time=0.6)
        self.play(a1.animate.shift(RIGHT * 0.25), b1.animate.shift(LEFT * 0.25), run_time=0.5)
        self.play(a1.animate.shift(LEFT * 0.9), b1.animate.shift(RIGHT * 0.9), run_time=0.5)
        r1 = T("밀어 내요", 36, ORANGE).move_to([5.55, 1.15, 0])
        self.play(FadeIn(r1), run_time=0.4)
        self.settle()
        self.say(f"N극과 S극: {b_('끌어당겨요')}", "N극과 S극처럼 다른 극끼리 가까이 하면 서로 끌어당겨요.")
        self.play(FadeIn(l2), FadeIn(a2), FadeIn(b2), run_time=0.6)
        self.play(a2.animate.shift(RIGHT * 0.5), b2.animate.shift(LEFT * 0.5), run_time=0.5)
        self.play(a2.animate.shift(RIGHT * 0.25), b2.animate.shift(LEFT * 0.25), run_time=0.25)
        r2 = T("끌어당겨요", 36, BLUE).move_to([5.55, -0.75, 0])
        self.play(FadeIn(r2), run_time=0.4)
        self.settle()
        self.say("S극과 S극도 같은 극이라 밀어 내요", "S극과 S극도 같은 극이라서 서로 밀어 내요.")
        self.settle()
        clear_stage(self, keep=(self.head,))
        st = K.stand(h=3.2).move_to([0, -0.55, 0])
        base_y = st.get_bottom()[1] + 0.2
        rings = VGroup(*[K.ring_flat(w=1.7, h=0.36).move_to([0, base_y + 0.2 + i * 0.95, 0]) for i in range(3)])
        self.say(f"고리 자석이 {o('공중에 떠 있어요')}",
                 "고리 자석이 공중에 떠 있어요. 같은 극끼리 마주 보게 끼우면 서로 밀어 내기 때문이에요.")
        self.play(FadeIn(st), FadeIn(rings, lag_ratio=0.2), run_time=0.8)
        self.settle()
        self.repeat("밀어 내는 힘")

    # ── 6. 나침반 ──
    def w_compass(self):
        self.word_intro(6, "나침반", ["나침반 바늘은 자석으로 만들어졌어요"],
                        "여섯 번째 낱말은 나침반이에요. 나침반.",
                        "나침반 바늘은 자석으로 만들어졌어요.")
        ph = F.photo("w4u11/compass", height=4.5).move_to([0, 0.05, 0])
        self.say(f"바늘의 {r_('빨간색 부분')}(N극)이 가리키는 방향이 {o('북쪽')}",
                 "나침반을 평평한 곳에 놓고 바늘이 멈출 때까지 기다려요. 바늘의 N극, 빨간색 부분이 가리키는 방향이 북쪽이에요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["compass_red"], "빨간색 부분 · N극", to=(2.9, 0.9), size=34, color=RED)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        cp = K.compass(r=1.35, ang=PI / 2).move_to([-2.6, 0.55, 0])
        mag = K.bar_magnet("N", w=3.0, h=0.66).move_to([3.6, 0.55, 0])
        self.add(cp)
        self.say(f"막대자석의 {r_('N극')}을 가까이 하면?", "막대자석의 N극을 나침반에 가까이 해 봐요.")
        self.play(FadeIn(cp), FadeIn(mag), run_time=0.5)
        self.play(mag.animate.move_to([1.6, 0.55, 0]), Rotate(cp.needle, PI / 2, about_point=cp.cen.get_center()),
                  run_time=1.0)
        self.say(f"빨간색 부분이 자석의 {o('반대쪽')}을 가리켜요",
                 "빨간색 부분이 자석의 반대쪽을 가리켜요. 같은 극끼리 밀어 내기 때문이에요.")
        self.settle()
        mag2 = K.bar_magnet("S", w=3.0, h=0.66).move_to(mag)
        self.play(FadeOut(mag), FadeIn(mag2), Rotate(cp.needle, PI, about_point=cp.cen.get_center()), run_time=1.0)
        self.say(f"S극을 가까이 하면 빨간색 부분이 {b_('자석 쪽')}을 가리켜요",
                 "S극을 가까이 하면 빨간색 부분이 막대자석 쪽을 가리켜요. 다른 극끼리 끌어당기기 때문이에요.")
        self.settle()
        nt = text_card([f"극에 따라 방향이 달라져요 → 바늘은 {o('자석')}"], size=36).move_to([0, -1.6, 0])
        self.say(f"그래서 나침반 바늘은 {o('자석')}이에요",
                 "막대자석의 극에 따라 바늘이 가리키는 방향이 달라져요. 그래서 나침반 바늘은 자석으로 만들어졌다는 것을 알 수 있어요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("나침반")

    # ── 7. 자석을 이용한 물건 ──
    def w_use(self):
        self.word_intro(7, "자석을 이용한 물건", ["우리는 일상생활에서", "자석을 다양하게 이용해요"],
                        "마지막 일곱 번째 낱말은 자석을 이용한 물건이에요. 자석을 이용한 물건.",
                        "우리는 일상생활에서 자석을 다양하게 이용해요.", head_size=50)
        ph = F.photo("w4u11/aquarium", height=4.5).move_to([0, 0.05, 0])
        self.say("어항 청소 도구", "어항 청소 도구예요. 어항 밖의 자석을 움직이면 안쪽 스펀지 속 자석이 따라 움직여요.")
        self.play(FadeIn(ph), run_time=0.6)
        a1, t1 = F.callout(ph, P["aq_out"], "밖의 자석", to=(-2.4, 1.1), size=34)
        a2, t2 = F.callout(ph, P["aq_in"], "안쪽 자석", to=(2.4, 1.1), size=34, color=BLUE)
        self.play(GrowArrow(a1), FadeIn(t1), GrowArrow(a2), FadeIn(t2), run_time=0.7)
        self.say(f"{b_('다른 극')}끼리 끌어당겨 손을 대지 않고 닦아요",
                 "서로 다른 극끼리 마주 보아 끌어당기는 힘을 이용해요. 직접 손을 대지 않고 어항 안쪽 면을 닦을 수 있어요.")
        self.settle()
        clear_stage(self, keep=(self.head,))
        ex = VGroup(*[text_card(l, size=34, w=4.0) for l in
                      (["자석 단추 가방", "쉽게 여닫아요"], ["철 클립 통", "클립이 입구에 붙어", "쉽게 꺼내요"],
                       ["자석 정리함", "철로 만든 물체에", "붙여서 써요"])])
        ex.arrange(RIGHT, buff=0.35).move_to([0, 0.2, 0])
        self.say("우리 주변의 자석을 이용한 물건", "자석 단추가 달린 가방은 쉽게 여닫을 수 있어요. 입구에 자석이 있는 철 클립 통은 클립을 쉽게 꺼낼 수 있어요. 자석을 이용한 물건 정리함은 철로 만든 물체에 붙여서 쓸 수 있어요.")
        self.play(FadeIn(ex, lag_ratio=0.2), run_time=1.0)
        self.settle()
        self.repeat("자석을 이용한 물건")


class w4u11(W4U11):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
