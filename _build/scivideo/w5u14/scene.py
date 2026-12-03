"""「과학 낱말 사전」 5학년 1학기 4단원 — 우리 몸의 구조와 기능 (낱말 6개: 기관, 뼈와 근육, 소화기관, 순환기관,
호흡기관, 배설기관)

바탕: grade5/science/sem1/u4-1 ~ u4-8.html (원본 grade5/science/_build_tb/src/u4-*.html)
  기관(u4-1 '기관: 우리가 살아가는 데 필요한 일을 하는 몸속 부분(심장, 폐, 뇌 등)'),
  뼈와 근육(u4-1 한눈에 쏙 '뼈와 근육은 우리 몸을 움직이게 합니다', '뼈는 몸의 형태를 만들고 몸을 지탱하며, 심장·폐·뇌 등 몸속 기관을 보호해요',
    '근육은 뼈에 연결되어 있어요', '근육이 줄어들거나 늘어나면서 뼈를 움직여 몸이 움직여요'),
  소화기관(u4-2 '음식물 속의 영양소를 몸에서 흡수할 수 있도록 음식물을 잘게 쪼개는 과정을 소화라고 하고, 이를 담당하는 기관을 소화기관',
    입 → 식도 → 위 → 작은창자 → 큰창자 → 항문, 기관마다 하는 일, 간·쓸개·이자),
  순환기관(u4-3 '이러한 혈액의 이동을 혈액 순환이라 하고, 이를 담당하는 기관을 순환기관', '심장은 끊임없이 펌프 작용을 하여 혈액을 온몸으로 보내요',
    '혈관을 따라 이동하며 영양소와 산소를 온몸에 운반하고, 다시 심장으로 돌아오는'),
  호흡기관(u4-4 '숨을 들이마시고 내쉬는 활동을 호흡이라고 하고, 이를 담당하는 기관을 호흡기관', 코 → 숨관 → 숨관가지 → 폐,
    '폐는 산소를 받아들이고, 이산화 탄소를 몸 밖으로 내보냅니다'),
  배설기관(u4-5 '노폐물을 걸러 내어 몸 밖으로 내보내는 과정을 배설이라 하고, 이를 담당하는 기관을 배설기관', 콩팥·오줌관·방광),
  기관의 관계(u4-6 '우리 몸의 각 기관은 서로 영향을 주고받으며 작용해요'), 질병(u4-7).
실제 그림: photos/w5u14/ (WANT.md)
미리보기: MEDIA=media_p/w5u14 ./render.sh w5u14 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w5u14
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, Group, GrowArrow, Transform, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s5u14 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def steps(names, size=32):
    row = VGroup()
    for i, n in enumerate(names):
        if i:
            row.add(T("→", size, SOFT))
        row.add(T(n, size, INK))
    return row.arrange(RIGHT, buff=0.18)


class W5U14(WordScene):
    GRADE, SEM = 5, 1
    UNIT = 4
    EP_TITLE = "우리 몸의 구조와 기능"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["기관", "뼈와 근육", "소화기관", "순환기관", "호흡기관", "배설기관"],
                   "오늘은 우리 몸의 구조와 기능 단원의 낱말 여섯 개를 배워요. 기관, 뼈와 근육, 소화기관, 순환기관, 호흡기관, 배설기관이에요.",
                   per_row=3)
        self.w_organ()
        self.w_bone()
        self.w_digest()
        self.w_circ()
        self.w_resp()
        self.w_excr()
        self.together()
        self.quiz([
            (["음식물 속의 영양소를 흡수할 수 있도록", "음식물을 잘게 쪼개는 과정을 담당하는 기관"], "ㅅㅎㄱㄱ", "소화기관",
             "음식물 속의 영양소를 몸에서 흡수할 수 있도록 음식물을 잘게 쪼개는 과정을 담당하는 기관은 무엇일까요?", "정답은 소화기관이에요."),
            (["혈액 순환을 담당하는 기관", "심장과 혈관"], "ㅅㅎㄱㄱ", "순환기관",
             "혈액 순환을 담당하는 기관으로, 심장과 혈관이 있는 기관은 무엇일까요?", "정답은 순환기관이에요."),
            (["숨을 들이마시고 내쉬는 활동을", "담당하는 기관"], "ㅎㅎㄱㄱ", "호흡기관",
             "숨을 들이마시고 내쉬는 활동을 담당하는 기관은 무엇일까요?", "정답은 호흡기관이에요."),
            (["노폐물을 걸러 내어 몸 밖으로", "내보내는 과정을 담당하는 기관"], "ㅂㅅㄱㄱ", "배설기관",
             "노폐물을 걸러 내어 몸 밖으로 내보내는 과정을 담당하는 기관은 무엇일까요?", "정답은 배설기관이에요."),
        ])
        self.closing(f"우리 몸의 각 {o('기관')}은\n서로 영향을 주고받으며 작용해요",
                     next_preview="과학 낱말 사전 5학년 2학기 · 혼합물의 분리")
        self.wait(0.5)

    # ── 1. 기관 ──
    def w_organ(self):
        self.word_intro(1, "기관", ["우리가 살아가는 데 필요한 일을 하는", "몸속 부분(심장, 폐, 뇌 등)"],
                        "첫 번째 낱말은 기관이에요. 기관.",
                        "기관은 우리가 살아가는 데 필요한 일을 하는 몸속 부분이에요. 심장, 폐, 뇌 등이 있어요.",
                        sub_mean=f"필요한 일을 하는 {o('몸속 부분')}")
        b = K.body(['heart', 'lungL', 'lungR', 'trachea', 'stomach', 'small', 'large', 'kidL', 'kidR'], h=4.6).move_to([0, -0.2, 0])
        self.say("우리 몸속의 여러 기관", "우리 몸속에는 여러 가지 기관이 있어요. 기관마다 맡은 일이 있어요.")
        self.play(FadeIn(b), run_time=0.8)
        self.settle()
        self.repeat("기관")

    # ── 2. 뼈와 근육 ──
    def w_bone(self):
        self.word_intro(2, "뼈와 근육", ["뼈와 근육은", "우리 몸을 움직이게 해요"],
                        "두 번째 낱말은 뼈와 근육이에요. 뼈와 근육.",
                        "뼈와 근육은 우리 몸을 움직이게 해요.",
                        sub_mean=f"{o('뼈와 근육')}은 몸을 움직여요")
        sk = K.skeleton(h=4.5).move_to([-3.6, -0.2, 0])
        nt = text_card(["뼈는 몸의 형태를 만들고 몸을 지탱하며,", "심장 · 폐 · 뇌 등 몸속 기관을 보호해요"], size=30, w=7.0).move_to([2.6, 0.9, 0])
        self.say("뼈가 하는 일",
                 "우리 몸에는 생김새와 크기가 다양한 뼈가 있어요. 뼈는 몸의 형태를 만들고 몸을 지탱하며, 심장, 폐, 뇌 등 몸속 기관을 보호해요.")
        self.play(FadeIn(sk), FadeIn(nt), run_time=0.7)
        self.settle()
        clear_stage(self, keep=(self.head,))
        arm = K.arm_model(20, h=5.4).move_to([-3.2, 0.2, 0])
        nt2 = text_card(["근육은 뼈에 연결되어 있어요.", f"근육이 {o('줄어들거나 늘어나면서')}", "뼈를 움직여 몸이 움직여요"], size=32, w=6.2).move_to([3.0, 0.3, 0])
        self.say("근육이 뼈를 움직여요",
                 "근육은 뼈에 연결되어 있어요. 팔 안쪽 근육이 줄어들면 아래팔뼈가 따라 올라가 팔이 구부러져요. 근육이 줄어들거나 늘어나면서 뼈를 움직여 몸이 움직여요.")
        self.play(FadeIn(arm), FadeIn(nt2), run_time=0.6)
        self.play(Transform(arm, K.arm_model(80, h=5.4).move_to([-3.2, 0.2, 0])), run_time=1.2)
        self.settle()
        self.repeat("뼈와 근육")

    # ── 3. 소화기관 ──
    def w_digest(self):
        self.word_intro(3, "소화기관", ["음식물을 잘게 쪼개는 과정(소화)을", "담당하는 기관"],
                        "세 번째 낱말은 소화기관이에요. 소화기관.",
                        "음식물 속의 영양소를 몸에서 흡수할 수 있도록 음식물을 잘게 쪼개는 과정을 소화라고 하고, 이를 담당하는 기관을 소화기관이라고 해요.",
                        sub_mean=f"음식물을 잘게 쪼개는 {o('소화')}")
        b = K.body(K.DIGEST, h=4.5).move_to([-4.0, -0.2, 0])
        self.play(FadeIn(b), run_time=0.6)
        rows = VGroup(text_card(["입: 음식물을 이로 잘게 부수고, 혀로 침과 섞어요"], size=26, w=8.4, pad=0.2),
                      text_card(["식도: 음식물이 위로 이동하는 통로"], size=26, w=8.4, pad=0.2),
                      text_card(["위: 소화를 돕는 액체를 분비해 음식물을 잘게 쪼개요"], size=26, w=8.4, pad=0.2),
                      text_card(["작은창자: 더 잘게 쪼개고, 영양소와 대부분의 수분을 흡수"], size=26, w=8.4, pad=0.2),
                      text_card(["큰창자: 음식물 찌꺼기에서 수분을 흡수해요"], size=26, w=8.4, pad=0.2),
                      text_card(["항문: 남은 음식물 찌꺼기를 몸 밖으로 내보내요"], size=26, w=8.4, pad=0.2)).arrange(DOWN, buff=0.12)
        rows.scale_to_fit_height(min(rows.height, 4.2)).move_to([2.2, -0.2, 0])
        self.say(f"입 → 식도 → 위 → 작은창자 → 큰창자 → 항문",
                 "소화기관에는 입, 식도, 위, 작은창자, 큰창자, 항문 등이 있어요. 음식물은 입, 식도, 위, 작은창자, 큰창자를 거치며 소화되고, "
                 "영양소와 수분은 몸속으로 흡수되며, 나머지는 항문을 통해 몸 밖으로 나가요.")
        self.play(FadeIn(rows, lag_ratio=0.2), run_time=1.4)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w5u14/school_meal", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "꼭꼭 씹어 먹어요", size=30)
        nt = text_card(["간, 쓸개, 이자는", "음식물이 지나가지는 않지만", f"{o('소화를 돕는')} 기관이에요"], size=32, w=5.8).move_to([3.45, 0.3, 0])
        self.say("소화를 돕는 기관",
                 "입은 음식물을 이로 잘게 부숴요. 간, 쓸개, 이자는 음식물이 지나가지는 않지만 소화를 돕는 기관이에요.")
        self.play(FadeIn(ph), FadeIn(c1), FadeIn(nt), run_time=0.6)
        self.settle()
        self.repeat("소화기관")

    # ── 4. 순환기관 ──
    def w_circ(self):
        self.word_intro(4, "순환기관", ["혈액의 이동(혈액 순환)을", "담당하는 기관"],
                        "네 번째 낱말은 순환기관이에요. 순환기관.",
                        "심장에서 나온 혈액은 혈관을 따라 온몸을 돌고 다시 심장으로 돌아와요. 이러한 혈액의 이동을 혈액 순환이라 하고, "
                        "이를 담당하는 기관을 순환기관이라고 해요.",
                        sub_mean=f"혈액이 온몸을 도는 {r_('혈액 순환')}")
        b = K.body(['heart'], h=4.5, vessels=True).move_to([-3.8, -0.2, 0])
        rows = VGroup(text_card([f"순환기관에는 {r_('심장')}과 {r_('혈관')}이 있어요"], size=30, w=7.2),
                      text_card(["심장은 끊임없이 펌프 작용을 하여", "혈액을 온몸으로 보내요"], size=30, w=7.2),
                      text_card(["혈액은 혈관을 따라 이동하며", "영양소와 산소를 온몸에 운반해요"], size=30, w=7.2)).arrange(DOWN, buff=0.22)
        rows.scale_to_fit_height(min(rows.height, 4.1)).move_to([2.6, -0.2, 0])
        self.say("심장과 혈관",
                 "순환기관에는 심장과 혈관이 있어요. 심장은 끊임없이 펌프 작용을 하여 혈액을 온몸으로 보내요. 심장에서 나온 혈액은 혈관을 따라 "
                 "이동하며 영양소와 산소를 온몸에 운반하고, 다시 심장으로 돌아오는 순환 과정을 반복해요.")
        self.play(FadeIn(b), FadeIn(rows, lag_ratio=0.25), run_time=1.0)
        self.settle()
        self.repeat("순환기관")

    # ── 5. 호흡기관 ──
    def w_resp(self):
        self.word_intro(5, "호흡기관", ["숨을 들이마시고 내쉬는 활동(호흡)을", "담당하는 기관"],
                        "다섯 번째 낱말은 호흡기관이에요. 호흡기관.",
                        "숨을 들이마시고 내쉬는 활동을 호흡이라고 하고, 이를 담당하는 기관을 호흡기관이라고 해요.",
                        sub_mean=f"숨을 쉬는 {b_('호흡')}")
        b = K.body(K.RESP, h=4.5).move_to([-3.9, -0.2, 0])
        rows = VGroup(text_card(["호흡기관에는 코, 숨관, 숨관가지, 폐 등이 있어요"], size=28, w=7.4),
                      VGroup(T("숨을 들이마실 때", 28, BLUE), steps(["코", "숨관", "숨관가지", "폐"], 32)).arrange(DOWN, buff=0.15),
                      text_card([f"폐는 {b_('산소')}를 받아들이고,", "이산화 탄소를 몸 밖으로 내보내요"], size=30, w=7.4)).arrange(DOWN, buff=0.3)
        rows.scale_to_fit_height(min(rows.height, 4.1)).move_to([2.5, -0.2, 0])
        self.say("코 → 숨관 → 숨관가지 → 폐",
                 "호흡기관에는 코, 숨관, 숨관가지, 폐 등이 있어요. 숨을 들이마시면 공기가 코, 숨관, 숨관가지를 거쳐 폐로 들어가요. "
                 "폐는 산소를 받아들이고, 이산화 탄소를 몸 밖으로 내보내요.")
        self.play(FadeIn(b), FadeIn(rows, lag_ratio=0.25), run_time=1.0)
        self.settle()
        nt = text_card(["산소는 우리가 몸을 움직이거나", "몸속 기관이 일하는 데 쓰여요"], size=30, w=7.4)
        self.play(FadeOut(rows[2]), run_time=0.3)
        nt.scale_to_fit_width(rows[2].width).move_to(rows[2])
        self.say("산소는 어디에 쓰일까요?", "산소는 우리가 몸을 움직이거나 몸속 기관이 일하는 데 쓰여요.")
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        self.repeat("호흡기관")

    # ── 6. 배설기관 ──
    def w_excr(self):
        self.word_intro(6, "배설기관", ["노폐물을 걸러 내어 몸 밖으로 내보내는", "과정(배설)을 담당하는 기관"],
                        "마지막 여섯 번째 낱말은 배설기관이에요. 배설기관.",
                        "우리 몸에서 영양소가 쓰이면서 몸에 필요 없는 노폐물이 만들어져요. 노폐물을 걸러 내어 몸 밖으로 내보내는 과정을 배설이라 하고, "
                        "이를 담당하는 기관을 배설기관이라고 해요.",
                        sub_mean=f"노폐물을 내보내는 {g('배설')}")
        b = K.body(K.EXCR, h=4.5).move_to([-3.9, -0.2, 0])
        rows = VGroup(text_card(["배설기관에는 콩팥, 오줌관, 방광 등이 있어요"], size=28, w=7.4),
                      text_card([f"{g('콩팥')}은 혈액 속의 노폐물을 걸러 내어", "오줌을 만들어요"], size=30, w=7.4),
                      text_card(["오줌은 오줌관을 지나 방광에 모였다가", "몸 밖으로 나가요"], size=30, w=7.4)).arrange(DOWN, buff=0.25)
        rows.scale_to_fit_height(min(rows.height, 4.1)).move_to([2.5, -0.2, 0])
        self.say("콩팥 · 오줌관 · 방광",
                 "배설기관에는 콩팥, 오줌관, 방광 등이 있고, 콩팥은 혈액 속의 노폐물을 걸러 내어 오줌을 만들어요. "
                 "오줌은 오줌관을 지나 방광에 모였다가 몸 밖으로 나가요.")
        self.play(FadeIn(b), FadeIn(rows, lag_ratio=0.25), run_time=1.0)
        self.settle()
        self.repeat("배설기관")

    # ── 기관이 함께 일해요 ──
    def together(self):
        self.section("함께 일해요")
        ph = F.photo("w5u14/jump_rope", width=5.6).move_to([-3.7, 0.3, 0])
        c1 = F.caption(ph, "운동할 때", size=30)
        self.say("운동할 때 몸에서 일어나는 변화",
                 "운동을 하면 산소를 많이 흡수하기 위해 호흡이 빨라지고, 산소와 영양소를 온몸에 빠르게 운반하기 위해 심장이 빠르게 뛰어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        nt = text_card(["산소와 영양소를 온몸에 운반하고,", "이산화 탄소는 호흡기관으로,", "노폐물은 배설기관으로 운반해요",
                        f"→ 각 기관은 {o('서로 영향을')}", f"{o('주고받으며')} 작용해요"], size=34, w=6.8).move_to([3.0, 0.3, 0])
        self.say(f"각 기관은 {o('서로 영향을 주고받아요')}",
                 "순환기관은 산소와 영양소를 온몸에 운반하고, 이산화 탄소는 호흡기관으로, 노폐물은 배설기관으로 운반해요. "
                 "이처럼 우리 몸의 각 기관은 서로 영향을 주고받으며 작용해요.")
        self.play(FadeIn(nt), run_time=0.6)
        self.settle()
        clear_stage(self)


class w5u14(W5U14):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
