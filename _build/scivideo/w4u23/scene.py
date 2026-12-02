"""「과학 낱말 사전」 4학년 2학기 3단원 — 여러 가지 기체 (낱말 9개: 기체의 무게, 기체의 부피, 압력, 공기, 산소, 질소,
이산화 탄소, 헬륨, 수소)

바탕: grade4/science/sem2/u3-1 ~ u3-6.html (원본 grade4/science/_build_tb/src2/u3-*.html)
  기체의 무게(u3-1 한눈에 쏙 '공기와 같은 기체는 대부분 눈에 보이지 않고 손으로 잡을 수 없지만 무게가 있습니다', 페트병에 공기를 넣으면
    무게가 늘어남·공기를 빼면 줄어듦, 늘어난 만큼이 더 넣은 공기의 무게, 1 m 상자 약 1.29 kg·교실 공기 200 kg 정도),
  기체의 부피(u3-2 '기체가 차지하는 공간의 크기를 기체의 부피라고 해요', 집기병 고무풍선 뜨거운 물·얼음물, 한눈에 쏙 '기체는 온도에 따라
    부피가 달라집니다', 찌그러진 탁구공·냉장고 페트병),
  압력(u3-3 '일정한 넓이에 작용하는 힘을 압력이라고 해요', 주사기 피스톤, 공기를 빼는 장치 속 풍선, 산 정상 과자 봉지),
  공기(u3-4 '우리 주변의 공기에는 산소, 질소, 이산화 탄소 등 여러 가지 기체가 섞여 있어요', 질소 약 78 %·산소 약 21 %),
  산소(u3-4 '산소는 우리가 숨을 쉬는 데 반드시 필요하며, 다른 물질이 타는 것을 돕는 성질', 휴대용 산소통·고압 산소 치료 장치·산소 발생기),
  질소(u3-4 '과자 봉지에 질소를 채워 과자가 부서지거나 맛이 변하는 것을 막고 신선하게 보존', 에어백, '질소는 다른 물질과 잘 반응하지 않아'),
  이산화 탄소(u3-4 탄산음료 '톡 쏘는 느낌', 소화기 '공기보다 아래로 가라앉는 성질', 드라이아이스),
  헬륨(u3-4 '헬륨은 공기보다 가벼워 위로 뜨는 성질이 있어 풍선이나 비행선을 띄우는 데 이용돼요'),
  수소(u3-4 '수소는 오염 물질을 내보내지 않는 친환경 연료로, 수소 자동차와 수소 연료 전지 드론에 이용').
  '기체의 무게'·'공기'·'산소' 등은 앱에 '~라고 해요' 꼴 뜻 문장이 없어 한눈에 쏙·조사 자료 문장을 뜻 자리에 씀.
실제 그림: photos/w4u23/ (WANT.md)
미리보기: MEDIA=media_p/w4u23 ./render.sh w4u23 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w4u23
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, GrowArrow, Indicate, Transform, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s4u23 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {
    "tire": (900, 640), "pump": (1350, 500),
    "bag": (960, 560),
    "candle": (960, 500),
    "soda": (960, 600),
    "balloons": (960, 400),
}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def gas(name, s=None):
    return f'<span foreground="{K.GAS_COL[name]}">{s or name}</span>'


class W4U23(WordScene):
    GRADE, SEM = 4, 2
    UNIT = 3
    EP_TITLE = "여러 가지 기체"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["기체의 무게", "기체의 부피", "압력", "공기", "산소", "질소", "이산화 탄소", "헬륨", "수소"],
                   "오늘은 여러 가지 기체 단원의 낱말 아홉 개를 배워요. 기체의 무게, 기체의 부피, 압력, 공기, 산소, 질소, "
                   "이산화 탄소, 헬륨, 수소예요.", per_row=3)
        self.w_weight()
        self.w_volume()
        self.w_pressure()
        self.compare()
        self.w_air()
        self.w_oxygen()
        self.w_nitrogen()
        self.w_co2()
        self.w_helium()
        self.w_hydrogen()
        self.quiz([
            (["기체가 차지하는 공간의 크기"], "ㄱㅊㅇ ㅂㅍ", "기체의 부피",
             "기체가 차지하는 공간의 크기를 무엇이라고 할까요?", "정답은 기체의 부피예요."),
            (["일정한 넓이에 작용하는 힘"], "ㅇㄹ", "압력",
             "일정한 넓이에 작용하는 힘을 무엇이라고 할까요?", "정답은 압력이에요."),
            (["우리가 숨을 쉬는 데 반드시 필요하며,", "다른 물질이 타는 것을 돕는 기체"], "ㅅㅅ", "산소",
             "우리가 숨을 쉬는 데 반드시 필요하며, 다른 물질이 타는 것을 돕는 성질이 있는 기체는 무엇일까요?", "정답은 산소예요."),
            (["공기를 구성하는 기체 중 하나,", "과자 봉지에 들어 있고 식품 보관에 이용"], "ㅈㅅ", "질소",
             "공기를 구성하는 기체 중 하나로, 과자 봉지에 들어 있고 식품을 보관하는 데 이용되는 기체는 무엇일까요?",
             "정답은 질소예요."),
        ])
        self.closing(f"기체는 {o('무게')}가 있고, {r_('온도')}와 {b_('압력')}에 따라 {o('부피')}가 달라져요\n"
                     f"여러 가지 기체는 우리 생활에 다양하게 이용돼요",
                     next_preview="과학 낱말 사전 4학년 · 기후변화와 우리 생활")
        self.wait(0.5)

    # ── 1. 기체의 무게 ──
    def w_weight(self):
        self.word_intro(1, "기체의 무게", ["공기와 같은 기체는 대부분 눈에 보이지 않고", "손으로 잡을 수 없지만 무게가 있어요"],
                        "첫 번째 낱말은 기체의 무게예요. 기체의 무게.",
                        "공기와 같은 기체는 대부분 눈에 보이지 않고 손으로 잡을 수 없지만 무게가 있어요.",
                        sub_mean=f"기체도 {o('무게')}가 있어요")
        ph = F.photo("w4u23/bike_pump", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "펌프로 타이어에 공기 넣기", size=30)
        self.say("빵빵해진 자전거의 무게는?",
                 "바람이 빠져 납작한 자전거 타이어에 펌프로 공기를 넣어요. 빵빵해진 자전거의 무게는 어떻게 될까요?")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.settle()
        rows = VGroup(text_card([f"공기를 넣으면 무게가 {r_('늘어나요')}"], size=32, w=6.0),
                      text_card([f"공기를 빼면 무게가 {b_('줄어들어요')}"], size=32, w=6.0),
                      text_card(["늘어난 만큼이 더 넣은 공기의 무게"], size=32, w=6.0)).arrange(DOWN, buff=0.28)
        rows.move_to([3.45, 0.3, 0])
        self.say("페트병에 공기를 넣고 빼며 무게를 재요",
                 "전자저울로 재어 보면, 페트병에 공기를 넣은 후의 무게는 넣기 전보다 늘어나고, 공기를 빼는 장치에서 공기를 뺀 후의 "
                 "무게는 빼기 전보다 줄어들어요. 늘어난 만큼이 더 넣은 공기의 무게예요.")
        self.play(FadeIn(rows, lag_ratio=0.3), run_time=1.0)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card(["가로, 세로, 높이가 모두 1 m인 상자에 가득 든 공기: 약 1.29 kg", "교실 안 공기: 200 kg 정도"],
                       size=34).move_to([0, 0.4, 0])
        self.say("교실 안 공기의 무게",
                 "가로, 세로, 높이가 모두 1미터인 상자에 가득 든 공기의 무게는 약 1.29킬로그램이에요. 교실 안 공기는 200킬로그램 정도예요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("기체의 무게")

    # ── 2. 기체의 부피 ──
    def w_volume(self):
        self.word_intro(2, "기체의 부피", ["기체가 차지하는 공간의 크기"],
                        "두 번째 낱말은 기체의 부피예요. 기체의 부피.",
                        "기체가 차지하는 공간의 크기를 기체의 부피라고 해요.")
        def setup(kind, k):
            tk = K.tank(kind, w=3.0, h=1.3)
            jb = K.jar_balloon(k).scale(0.85)
            jb.move_to(tk.get_bottom() + UP * (jb.height / 2 + 0.1))
            return VGroup(tk, jb)
        hot = setup("hot", 0.0).move_to([-3.4, 0.0, 0])
        ice = setup("ice", 0.0).move_to([3.4, 0.0, 0])
        lh = T("뜨거운 물", 34, RED).next_to(hot, DOWN, buff=0.2)
        li = T("얼음물", 34, BLUE).next_to(ice, DOWN, buff=0.2)
        self.say("고무풍선을 씌운 집기병을 넣어 봐요",
                 "고무풍선을 씌운 집기병을 뜨거운 물과 얼음물에 넣어 봐요.")
        self.play(FadeIn(hot), FadeIn(ice), FadeIn(lh), FadeIn(li), run_time=0.6)
        hot2 = setup("hot", 0.9).move_to(hot.get_center())
        hot2.align_to(hot, DOWN)
        ice2 = setup("ice", -0.8).move_to(ice.get_center())
        ice2.align_to(ice, DOWN)
        self.say(f"뜨거운 물: 풍선이 {r_('부풀어 올라요')} / 얼음물: {b_('쪼그라들어요')}",
                 "뜨거운 물에 넣으면 고무풍선이 부풀어 오르고, 얼음물에 넣으면 고무풍선이 쪼그라들어 집기병 안으로 들어가요.")
        self.play(Transform(hot, hot2), Transform(ice, ice2), run_time=1.4)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card([f"온도가 높아지면 기체의 부피는 {r_('늘어나고')},", f"온도가 낮아지면 {b_('줄어들어요')}"],
                       size=40).move_to([0, 0.4, 0])
        self.say(f"기체는 {r_('온도')}에 따라 부피가 달라져요",
                 "기체는 온도에 따라 부피가 달라져요. 온도가 높아지면 기체의 부피는 늘어나고, 온도가 낮아지면 기체의 부피는 줄어들어요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ex = VGroup(text_card([f"찌그러진 탁구공을 뜨거운 물에 넣으면 탁구공이 {r_('펴져요')}"], size=36),
                    text_card([f"물이 조금 남은 페트병을 냉장고에 넣으면 페트병이 {b_('찌그러져요')}"], size=36))
        ex.arrange(DOWN, buff=0.4).move_to([0, 0.4, 0])
        self.say("우리 주변의 예",
                 "찌그러진 탁구공을 뜨거운 물에 넣으면 탁구공이 다시 펴져요. 탁구공 속 공기의 부피가 늘어나기 때문이에요. "
                 "물이 조금 남은 페트병을 냉장고에 넣어 두면 페트병이 찌그러져요. 페트병 속 공기의 부피가 줄어들기 때문이에요.")
        self.play(FadeIn(ex, lag_ratio=0.3), run_time=0.8)
        self.settle()
        self.repeat("기체의 부피")

    # ── 3. 압력 ──
    def w_pressure(self):
        self.word_intro(3, "압력", ["일정한 넓이에 작용하는 힘"],
                        "세 번째 낱말은 압력이에요. 압력.",
                        "일정한 넓이에 작용하는 힘을 압력이라고 해요.")
        sy = K.syringe(40, capped=True).scale(1.35).move_to([0, 0.5, 0])
        self.say("주사기 입구를 막고 피스톤을 눌러요",
                 "주사기에 공기를 40밀리리터 넣고 주사기 마개로 입구를 막은 뒤, 피스톤을 눌러 봐요.")
        self.play(FadeIn(sy), run_time=0.6)
        sy2 = K.syringe(25, capped=True, force=0.6).scale(1.35)
        sy2.shift(sy[1].get_center() - sy2[1].get_center())
        self.say(f"압력이 높아지면 부피가 {b_('줄어들어요')}",
                 "피스톤을 누르면 주사기 속 공기에 작용하는 압력이 높아져요. 압력이 높아지면 피스톤이 들어가고 공기의 부피가 줄어요.")
        self.play(Transform(sy, sy2), run_time=1.2)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w4u23/snack_mountain", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "산 정상에서 부풀어 오른 과자 봉지", size=28)
        self.say(f"압력이 낮아지면 부피가 {r_('늘어나요')}",
                 "공기를 빼는 장치로 용기 속 공기를 빼내면 고무풍선에 작용하는 압력이 낮아져 고무풍선이 커져요. "
                 "높은 산 정상은 산 아래보다 주위의 압력이 낮아 과자 봉지가 부풀어 올라요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        nt = text_card([f"압력이 높아지면", f"부피가 {b_('줄어들고')},", f"압력이 낮아지면", f"부피가 {r_('늘어나요')}"], size=36, w=5.6)
        nt.move_to([3.45, 0.3, 0])
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("압력")

    # ── 온도 · 압력 견주기 ──
    def compare(self):
        self.section("견주어 봐요")
        c1 = text_card([r_("온도"), f"높아지면 부피 {r_('늘어남')}", f"낮아지면 부피 {b_('줄어듦')}", "예: 탁구공 · 페트병"], size=34, w=5.8)
        c2 = text_card([b_("압력"), f"높아지면 부피 {b_('줄어듦')}", f"낮아지면 부피 {r_('늘어남')}", "예: 주사기 · 과자 봉지"], size=34, w=5.8)
        VGroup(c1, c2).arrange(RIGHT, buff=0.6).move_to([0, 0.3, 0])
        self.say("온도와 압력을 견주어 봐요",
                 "온도가 높아지면 기체의 부피는 늘어나지만, 압력이 높아지면 기체의 부피는 줄어들어요. 방향이 반대예요.")
        self.play(FadeIn(c1, shift=UP * 0.2), FadeIn(c2, shift=UP * 0.2), run_time=0.7)
        self.settle()
        clear_stage(self)

    # ── 4. 공기 ──
    def w_air(self):
        self.word_intro(4, "공기", ["산소, 질소, 이산화 탄소 등", "여러 가지 기체가 섞여 있어요"],
                        "네 번째 낱말은 공기예요. 공기.",
                        "우리 주변의 공기에는 산소, 질소, 이산화 탄소 등 여러 가지 기체가 섞여 있어요. "
                        "이 기체들은 우리 생활에서 다양하게 이용돼요.",
                        sub_mean=f"여러 가지 기체가 {o('섞여 있어요')}")
        bar = K.air_bar(w=11.0, h=1.0).move_to([0, 0.5, 0])
        self.say(f"{gas('질소')} 약 78 %, {gas('산소')} 약 21 %",
                 "공기를 이루는 기체 중 질소가 가장 많아요. 질소가 약 78퍼센트, 산소가 약 21퍼센트예요.")
        self.play(FadeIn(bar, shift=UP * 0.2), run_time=0.8)
        self.settle()
        nt = text_card(["기타: 아르곤, 이산화 탄소, 네온, 헬륨, 수소 등 아주 적은 양"], size=30).move_to([0, -1.5, 0])
        self.say("그 밖의 기체",
                 "그 밖에 아르곤, 이산화 탄소와 아주 적은 양의 네온, 헬륨, 수소 등이 있어요.")
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        self.repeat("공기")

    # ── 5. 산소 ──
    def w_oxygen(self):
        self.word_intro(5, "산소", ["우리가 숨을 쉬는 데 반드시 필요하며,", "다른 물질이 타는 것을 돕는 성질이 있는 기체"],
                        "다섯 번째 낱말은 산소예요. 산소.",
                        "산소는 우리가 숨을 쉬는 데 반드시 필요하며, 다른 물질이 타는 것을 돕는 성질이 있어요.",
                        sub_mean=f"숨 쉬기 · 타는 것을 도와요")
        ph = K.pic_card(K.candle(True), "", w=4.4, h=3.6).move_to([-3.6, 0.3, 0])
        c1 = M(f"{gas('산소')}는 타는 것을 도와요", 32).next_to(ph, DOWN, buff=0.2)
        self.say("다른 물질이 타는 것을 도와요", "산소는 다른 물질이 타는 것을 돕는 성질이 있어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        cards = VGroup(K.pic_card(K.o2_can(), "휴대용 산소통", w=2.7, h=2.3, size=26),
                       K.pic_card(K.chamber(), "고압 산소 치료 장치", w=2.7, h=2.3, size=24),
                       K.pic_card(K.o2_maker(), "산소 발생기", w=2.7, h=2.3, size=26))
        cards[1:].arrange(RIGHT, buff=0.25)
        VGroup(cards[0], cards[1:]).arrange(DOWN, buff=0.25).move_to([3.45, 0.3, 0])
        self.say(f"{gas('산소')}의 쓰임새",
                 "산소는 생물이 숨을 쉬는 데 필요해요. 휴대용 산소통, 고압 산소 치료 장치에 이용돼요. "
                 "산소 발생기는 산소를 모아 내보내 사람이 숨을 편하게 쉴 수 있도록 도와줘요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=0.9)
        self.settle()
        self.repeat("산소")

    # ── 6. 질소 ──
    def w_nitrogen(self):
        self.word_intro(6, "질소", ["공기를 이루는 기체 중 가장 많은 기체,", "식품을 보존하는 데 이용"],
                        "여섯 번째 낱말은 질소예요. 질소.",
                        "공기를 이루는 기체 중 질소가 가장 많아요. 질소는 다른 물질과 잘 반응하지 않아 식품을 보존하는 데 이용해요.",
                        sub_mean=f"{gas('질소')}는 식품을 보존해요")
        cards = VGroup(K.pic_card(K.snack_bag(0.6, label=False), "질소 포장 과자 봉지", w=4.6, h=3.4, size=30),
                       K.pic_card(K.airbag(), "에어백", w=4.6, h=3.4, size=30)).arrange(RIGHT, buff=0.6).move_to([0, 0.3, 0])
        self.say("과자 봉지와 에어백",
                 "과자 봉지에 질소를 채워 과자가 부서지거나 맛이 변하는 것을 막고 신선하게 보존해요. "
                 "자동차 사고가 나면 질소가 에어백을 채워 충격을 줄이고 탑승자를 보호해요.")
        self.play(FadeIn(cards, lag_ratio=0.3), run_time=0.8)
        self.settle()
        self.repeat("질소")

    # ── 7. 이산화 탄소 ──
    def w_co2(self):
        self.word_intro(7, "이산화 탄소", ["탄산음료의 톡 쏘는 느낌,", "공기보다 아래로 가라앉는 성질"],
                        "일곱 번째 낱말은 이산화 탄소예요. 이산화 탄소.",
                        "이산화 탄소는 탄산음료 속에 녹아 있어 톡 쏘는 느낌을 내요. 이산화 탄소는 공기보다 아래로 가라앉는 성질이 있어요.",
                        sub_mean=f"{gas('이산화 탄소')}: 톡 쏘는 느낌 · 아래로 가라앉아요")
        ph = F.photo("w4u23/soda", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "탄산음료의 기포", size=32)
        self.say("탄산음료의 기포는 이산화 탄소",
                 "탄산음료의 기포는 공기 방울이 아니라 이산화 탄소예요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        cards = VGroup(K.pic_card(K.extinguisher(), "이산화 탄소 소화기", w=2.9, h=2.6, size=24),
                       K.pic_card(K.dry_ice(), "드라이아이스", w=2.9, h=2.6, size=26)).arrange(RIGHT, buff=0.25)
        cards.move_to([3.45, 0.9, 0])
        nt = text_card(["공기보다 아래로 가라앉아", "불 주변의 공기를 막아요"], size=28, w=6.0).next_to(cards, DOWN, buff=0.25)
        self.say(f"{gas('이산화 탄소')}의 쓰임새",
                 "이산화 탄소는 공기보다 아래로 가라앉는 성질이 있어, 불이 났을 때 공기를 막아 불을 끄는 소화기에 이용돼요. "
                 "고체 이산화 탄소인 드라이아이스는 아이스크림이 녹지 않게 차갑게 하는 데 이용돼요.")
        self.play(FadeIn(cards, lag_ratio=0.2), FadeIn(nt), run_time=0.8)
        self.settle()
        self.repeat("이산화 탄소")

    # ── 8. 헬륨 ──
    def w_helium(self):
        self.word_intro(8, "헬륨", ["공기보다 가벼워 위로 뜨는 성질"],
                        "여덟 번째 낱말은 헬륨이에요. 헬륨.",
                        "헬륨은 공기보다 가벼워 위로 뜨는 성질이 있어요.",
                        sub_mean=f"{gas('헬륨')}은 공기보다 가벼워요")
        ph = F.photo("w4u23/helium_balloons", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "천장 쪽에 떠 있는 헬륨 풍선", size=30)
        self.say("헬륨 풍선은 위로 떠요",
                 "헬륨은 공기보다 가벼워 위로 뜨는 성질이 있어 풍선이나 비행선을 띄우는 데 이용돼요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        card = K.pic_card(K.airship(), "비행선", w=4.4, h=2.8, size=30).move_to([3.45, 0.3, 0])
        self.play(FadeIn(card, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("헬륨")

    # ── 9. 수소 ──
    def w_hydrogen(self):
        self.word_intro(9, "수소", ["오염 물질을 내보내지 않는 친환경 연료"],
                        "마지막 아홉 번째 낱말은 수소예요. 수소.",
                        "수소는 오염 물질을 내보내지 않는 친환경 연료예요.",
                        sub_mean=f"{gas('수소')}는 친환경 연료예요")
        cards = VGroup(K.pic_card(K.h2_car(), "수소 자동차", w=4.6, h=2.7, size=30),
                       K.pic_card(K.drone(), "수소 연료 전지 드론", w=4.6, h=2.7, size=30)).arrange(RIGHT, buff=0.6).move_to([0, 0.85, 0])
        self.say("수소 자동차와 수소 연료 전지 드론",
                 "수소는 수소 자동차와 수소 연료 전지 드론에 이용돼요.")
        self.play(FadeIn(cards, lag_ratio=0.3), run_time=0.8)
        self.settle()
        nt = text_card(["산소처럼 같은 종류의 기체라도", "여러 곳에 다양하게 이용돼요"], size=32).move_to([0, -1.55, 0])
        self.say("기체는 우리 생활에 다양하게 이용돼요",
                 "산소처럼 같은 종류의 기체라도 여러 곳에 다양하게 이용돼요.")
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        self.repeat("수소")


class w4u23(W4U23):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
