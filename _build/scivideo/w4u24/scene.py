"""「과학 낱말 사전」 4학년 2학기 4단원 — 기후변화와 우리 생활 (낱말 8개: 날씨, 기후, 기후변화, 폭염 · 한파,
가뭄 · 홍수 · 폭설, 산림 훼손, 해수면 상승, 친환경 기술)

바탕: grade4/science/sem2/u4-1 ~ u4-5.html (원본 grade4/science/_build_tb/src2/u4-*.html)
  날씨 · 기후 · 기후변화(u4-1 '비, 눈, 구름, 바람, 기온 등 그날그날의 대기 상태' · '일정한 지역에서 보통 30년 이상의 오랜 기간에 걸쳐
    나타나는 날씨의 평균적인 상태' · '오랜 기간에 걸쳐 평균적인 날씨가 변하는 것을 기후변화라고 해요', 열대 과일 뉴스),
  폭염 · 한파(u4-1 '기온이 평년보다 매우 높은 현상', '기온이 평년보다 매우 낮은 한파', 평균 폭염 일수 7.7 → 10.4 → 11.1 → 14일,
    '폭염과 한파는 기온 변화로'),
  가뭄 · 홍수 · 폭설(u4-1 '강수량이 평년보다 매우 적어 비가 오랫동안 내리지 않을 때', '짧은 시간 동안 비가 많이 내려 홍수',
    '눈이 평년보다 매우 많이 내리는 폭설', '가뭄과 폭설과 홍수는 강수량 변화로', '예전보다 더 자주 일어나고 정도도 심해지고 있어요'),
  산림 훼손(u4-2 '땅을 개발하려고 나무를 베거나 태워요. 숲이 점점 줄어들고 있어요', 산업의 변화·매연, 최근 100여 년, 한눈에 쏙),
  해수면 상승(u4-3 한눈에 쏙 '극지방과 육지의 빙하, 언 땅이 녹으면서 해수면이 상승', 글레이셔 국립 공원 빙하 100개 → 20여 개,
    모형실험(자갈 = 육지, 물 = 바닷물), 육지 면적이 줄고 해안 생태계 파괴),
  친환경 기술(u4-4 한눈에 쏙 '기후변화에 대응하기 위해 숲을 보존하고 친환경 기술을 개발해요', 친환경 에너지·친환경 자동차,
    우리가 할 수 있는 일 네 묶음, u4-5 꾸준한 실천).
  '산림 훼손'·'해수면 상승'·'친환경 기술'은 앱에 '~라고 해요' 꼴 뜻 문장이 없어 앱의 설명·한눈에 쏙 문장을 뜻 자리에 씀.
실제 그림: photos/w4u24/ (WANT.md)
미리보기: MEDIA=media_p/w4u24 ./render.sh w4u24 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w4u24
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, Arrow, Create, FadeIn, FadeOut, GrowArrow, GrowFromEdge, Indicate, Transform,
                   VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s4u24 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {
    "crack": (960, 760),
    "water": (960, 800),
    "stumps": (960, 760),
    "glacier": (900, 450), "melt": (960, 850),
    "solar": (600, 760), "wind": (1400, 400),
}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


class W4U24(WordScene):
    GRADE, SEM = 4, 2
    UNIT = 4
    EP_TITLE = "기후변화와 우리 생활"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["날씨", "기후", "기후변화", "폭염 · 한파", "가뭄 · 홍수 · 폭설", "산림 훼손", "해수면 상승", "친환경 기술"],
                   "오늘은 기후변화와 우리 생활 단원의 낱말 여덟 개를 배워요. 날씨, 기후, 기후변화, 폭염과 한파, "
                   "가뭄과 홍수와 폭설, 산림 훼손, 해수면 상승, 친환경 기술이에요.", per_row=4)
        self.w_weather()
        self.w_climate()
        self.compare()
        self.w_change()
        self.w_temp()
        self.w_rain()
        self.w_forest()
        self.w_sea()
        self.w_tech()
        self.quiz([
            (["일정한 지역에서 보통 30년 이상의", "오랜 기간에 걸쳐 나타나는 날씨의 평균적인 상태"], "ㄱㅎ", "기후",
             "일정한 지역에서 보통 30년 이상의 오랜 기간에 걸쳐 나타나는 날씨의 평균적인 상태는 무엇일까요?", "정답은 기후예요."),
            (["오랜 기간에 걸쳐", "평균적인 날씨가 변하는 것"], "ㄱㅎㅂㅎ", "기후변화",
             "오랜 기간에 걸쳐 평균적인 날씨가 변하는 것을 무엇이라고 할까요?", "정답은 기후변화예요."),
            (["기온이 평년보다", "매우 높은 현상"], "ㅍㅇ", "폭염",
             "기온이 평년보다 매우 높은 현상은 무엇일까요?", "정답은 폭염이에요."),
            (["기후변화로 극지방과 육지의 빙하,", "언 땅이 녹으면서 높아지는 것"], "ㅎㅅㅁ", "해수면",
             "기후변화로 극지방과 육지의 빙하, 언 땅이 녹으면서 무엇이 상승하고 있을까요?", "정답은 해수면이에요."),
        ])
        self.closing(f"인간의 활동으로 {r_('기후변화')}가 심해지고 있어요\n작은 행동부터 {g('꾸준히 실천')}하면 지구의 모습을 바꿀 수 있어요",
                     next_preview="과학 낱말 사전 5학년 · 지층과 화석")
        self.wait(0.5)

    # ── 1. 날씨 ──
    def w_weather(self):
        self.word_intro(1, "날씨", ["비, 눈, 구름, 바람, 기온 등", "그날그날의 대기 상태"],
                        "첫 번째 낱말은 날씨예요. 날씨.",
                        "날씨는 비, 눈, 구름, 바람, 기온 등 그날그날의 대기 상태예요.",
                        sub_mean=f"{o('그날그날')}의 대기 상태")
        pics = VGroup(*[VGroup(K.weather_pic(n, 2.2), T(t, 30)).arrange(DOWN, buff=0.2) for n, t in
                        (("폭염", "맑고 더운 날"), ("홍수", "비 오는 날"), ("폭설", "눈 오는 날"))])
        pics.arrange(RIGHT, buff=1.0).move_to([0, 0.3, 0])
        self.say("오늘은 맑고, 내일은 비가 와요",
                 "날씨는 그날그날 달라져요. 비가 오는 날도, 눈이 오는 날도, 맑고 더운 날도 있어요.")
        self.play(FadeIn(pics, lag_ratio=0.25), run_time=0.9)
        self.settle()
        self.repeat("날씨")

    # ── 2. 기후 ──
    def w_climate(self):
        self.word_intro(2, "기후", ["일정한 지역에서 보통 30년 이상의 오랜 기간에 걸쳐", "나타나는 날씨의 평균적인 상태"],
                        "두 번째 낱말은 기후예요. 기후.",
                        "기후는 일정한 지역에서 보통 30년 이상의 오랜 기간에 걸쳐 나타나는 날씨의 평균적인 상태예요.",
                        sub_mean=f"{o('30년 이상')} 날씨의 평균적인 상태")
        nt = text_card([f"날씨를 {o('30년 이상')} 모아 평균을 내면", "그 지역의 기후를 알 수 있어요"], size=38).move_to([0, 0.4, 0])
        self.say("오랜 기간의 평균", "기후는 하루의 날씨가 아니라, 오랜 기간에 걸친 날씨의 평균적인 상태예요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("기후")

    # ── 날씨 · 기후 견주기 ──
    def compare(self):
        self.section("견주어 봐요")
        c1 = text_card([o("날씨"), "그날그날의", "대기 상태"], size=36, w=5.8)
        c2 = text_card([g("기후"), "30년 이상 날씨의", "평균적인 상태"], size=36, w=5.8)
        VGroup(c1, c2).arrange(RIGHT, buff=0.6, aligned_edge=UP).move_to([0, 0.3, 0])
        self.say("날씨와 기후를 견주어 봐요",
                 "날씨는 그날그날의 대기 상태이고, 기후는 30년 이상의 오랜 기간에 걸쳐 나타나는 날씨의 평균적인 상태예요.")
        self.play(FadeIn(c1, shift=UP * 0.2), FadeIn(c2, shift=UP * 0.2), run_time=0.7)
        self.settle()
        clear_stage(self)

    # ── 3. 기후변화 ──
    def w_change(self):
        self.word_intro(3, "기후변화", ["오랜 기간에 걸쳐", "평균적인 날씨가 변하는 것"],
                        "세 번째 낱말은 기후변화예요. 기후변화.",
                        "오랜 기간에 걸쳐 평균적인 날씨가 변하는 것을 기후변화라고 해요.")
        nt = text_card(["우리나라에서도 열대 과일을 기를 수 있게 되었어요"], size=36).move_to([0, 1.1, 0])
        self.say("기후변화로 평균 기온이 높아졌어요",
                 "우리나라에서도 열대 과일을 기를 수 있게 된 까닭은 기후변화로 평균 기온이 높아졌기 때문이에요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        nt2 = text_card([f"최근에 가뭄, 폭설, 폭염, 한파, 홍수 등과 같은 {o('기후변화 현상')}이", "많이 나타나고 있어요"],
                        size=34).move_to([0, -1.0, 0])
        self.say("여러 가지 기후변화 현상",
                 "최근에 가뭄, 폭설, 폭염, 한파, 홍수 등과 같은 기후변화 현상이 많이 나타나고 있어요. "
                 "이런 현상은 예전보다 더 자주 일어나고 정도도 심해지고 있어요.")
        self.play(FadeIn(nt2, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("기후변화")

    # ── 4. 폭염 · 한파 ──
    def w_temp(self):
        self.word_intro(4, "폭염 · 한파", ["폭염: 기온이 평년보다 매우 높은 현상", "한파: 기온이 평년보다 매우 낮은 현상"],
                        "네 번째 낱말은 폭염과 한파예요. 폭염, 한파.",
                        "폭염은 기온이 평년보다 매우 높은 현상이에요. 한파는 기온이 평년보다 매우 낮은 현상이에요.",
                        sub_mean=f"{r_('폭염')}은 매우 덥고, {b_('한파')}는 매우 추워요")
        ch = K.bar_chart([7.7, 10.4, 11.1, 14], ["1984~1993", "1994~2003", "2004~2013", "2014~2023"],
                         vmax=20, step=5, w=7.0, h=3.2, ylabel="평균 폭염 일수(일)").move_to([-2.4, 0.1, 0])
        src = T("자료: 기상청 기상자료개방포털(「과학」 89쪽)", 22, SOFT).next_to(ch, DOWN, buff=0.15)
        self.say(f"평균 폭염 일수가 {r_('점점 늘어났어요')}",
                 "10년씩 평균 폭염 일수를 살펴보면, 1984년에서 1993년에 7.7일이던 평균 폭염 일수가 2014년에서 2023년에는 "
                 "14일로 늘어났어요. 폭염이 점점 잦아지고 있어요.")
        self.play(FadeIn(ch), FadeIn(src), run_time=0.8)
        cards = VGroup(VGroup(K.weather_pic("폭염", 2.0), T("폭염", 32, RED)).arrange(DOWN, buff=0.15),
                       VGroup(K.weather_pic("한파", 2.0), T("한파", 32, BLUE)).arrange(DOWN, buff=0.15)).arrange(DOWN, buff=0.4)
        cards.move_to([4.6, 0.1, 0])
        self.play(FadeIn(cards, lag_ratio=0.3), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card([f"폭염과 한파는 {o('기온 변화')}로 나타나는 현상"], size=38).move_to([0, 0.9, 0])
        nt2 = text_card(["폭염: 물을 자주 마시고 더운 시간에는 야외 활동을 줄여요", "한파: 따뜻하게 입고 대비해요"], size=32).move_to([0, -0.9, 0])
        self.say(f"{o('기온 변화')}로 나타나는 현상",
                 "폭염과 한파는 기온 변화로 나타나는 현상이에요. 폭염 때는 물을 자주 마시고 더운 시간에는 야외 활동을 줄여요. "
                 "갑자기 기온이 매우 낮아지는 한파는 따뜻하게 입고 대비해요.")
        self.play(FadeIn(nt), FadeIn(nt2, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("폭염, 한파", "다시 한번 말해 봐요. 폭염, 한파.")

    # ── 5. 가뭄 · 홍수 · 폭설 ──
    def w_rain(self):
        self.word_intro(5, "가뭄 · 홍수 · 폭설", ["가뭄: 강수량이 평년보다 매우 적어 비가 오랫동안 내리지 않음",
                                                 "홍수: 짧은 시간 동안 비가 많이 내림",
                                                 "폭설: 눈이 평년보다 매우 많이 내림"],
                        "다섯 번째 낱말은 가뭄, 홍수, 폭설이에요. 가뭄, 홍수, 폭설.",
                        "가뭄은 강수량이 평년보다 매우 적어 비가 오랫동안 내리지 않을 때 생겨요. 짧은 시간 동안 비가 많이 내리면 홍수가 나요. "
                        "폭설은 눈이 평년보다 매우 많이 내리는 현상이에요.",
                        sub_mean=f"{o('강수량 변화')}로 나타나요", head_size=52)
        p1 = F.photo("w4u24/drought", width=6.2).move_to([-3.25, 0.3, 0])
        c1 = F.caption(p1, "가뭄", size=36)
        p2 = F.photo("w4u24/flood", width=6.2).move_to([3.25, 0.3, 0])
        c2 = F.caption(p2, "홍수", size=36)
        self.say(f"{o('가뭄')}: 땅이 갈라져요", "비가 오랫동안 내리지 않으면 가뭄이 들어요.")
        self.play(FadeIn(p1), FadeIn(c1), run_time=0.6)
        self.settle()
        self.say(f"{b_('홍수')}: 마을이 물에 잠겨요",
                 "비가 갑자기 많이 내려 홍수가 난 마을이에요. 과거에 비해 심각한 홍수가 자주 발생하고 있어요.")
        self.play(FadeIn(p2), FadeIn(c2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card([f"가뭄과 폭설과 홍수는 {o('강수량 변화')}로 나타나는 현상"], size=38).move_to([0, 0.4, 0])
        self.say(f"{o('강수량 변화')}로 나타나는 현상", "가뭄과 폭설과 홍수는 강수량 변화로 나타나는 현상이에요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("가뭄, 홍수, 폭설", "다시 한번 말해 봐요. 가뭄, 홍수, 폭설.")

    # ── 6. 산림 훼손 ──
    def w_forest(self):
        self.word_intro(6, "산림 훼손", ["땅을 개발하려고 나무를 베거나 태워요", "숲이 점점 줄어들고 있어요"],
                        "여섯 번째 낱말은 산림 훼손이에요. 산림 훼손.",
                        "땅을 개발하려고 나무를 베거나 태워요. 숲이 점점 줄어들고 있어요.",
                        sub_mean=f"{r_('숲이 줄어들어요')}")
        trees = K.forest(3, w=2.4, h=1.5, seed=2)
        stumps = VGroup(*[K.stump(1.5) for _ in range(3)]).arrange(RIGHT, buff=0.35)
        fire = K.fire(0.9)
        land = VGroup(trees, stumps, fire).arrange(RIGHT, buff=0.4, aligned_edge=DOWN)
        ground = K.rect(land.width + 0.6, 0.18, "#9A6A3A", sw=0).next_to(land, DOWN, buff=0)
        ph = VGroup(land, ground).scale_to_fit_width(6.0).move_to([-3.2, 0.5, 0])
        c1 = M("나무를 베거나 태워 숲이 줄어요", 32).next_to(ph, DOWN, buff=0.35)
        self.say("나무를 베거나 태워요", "땅을 개발하려고 나무를 베거나 태우면서 숲이 점점 줄어들고 있어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        fac = VGroup(K.factory(True), T("공장의 매연", 30)).arrange(DOWN, buff=0.2)
        fac.scale_to_fit_height(2.2)
        nt = text_card(["농업에서 공업으로 산업이 변하면서", "공장에서 물건을 많이 생산하고", "매연이 생겨요"], size=30, w=5.8)
        VGroup(fac, nt).arrange(DOWN, buff=0.3).move_to([3.45, 0.3, 0])
        self.say("산업의 변화도 기후변화에 영향을 줘요",
                 "농업에서 공업으로 산업이 변하면서 공장에서 물건을 많이 생산하고 매연이 생겨요.")
        self.play(FadeIn(fac), FadeIn(nt, shift=UP * 0.2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt2 = text_card(["산림을 훼손하고 물과 에너지를 낭비하는 등", f"최근에 급격하게 늘어난 {r_('인간의 활동')}은",
                         "기후변화에 영향을 주고 있어요"], size=36).move_to([0, 0.4, 0])
        self.say(f"{r_('인간의 활동')}과 기후변화",
                 "기후는 자연적으로도 변해 왔지만, 인간의 활동이 많아진 최근 100여 년 동안 급격하게 변하고 있어요. "
                 "산림을 훼손하고 물과 에너지를 낭비하는 등 최근에 급격하게 늘어난 인간의 활동은 기후변화에 영향을 주고 있어요.")
        self.play(FadeIn(nt2, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("산림 훼손")

    # ── 7. 해수면 상승 ──
    def w_sea(self):
        self.word_intro(7, "해수면 상승", ["기후변화로 극지방과 육지의 빙하,", "언 땅이 녹으면서 해수면이 상승해요"],
                        "일곱 번째 낱말은 해수면 상승이에요. 해수면 상승.",
                        "기후변화로 극지방과 육지의 빙하, 언 땅이 녹으면서 해수면이 상승하고 있어요.",
                        sub_mean=f"바닷물의 높이가 {r_('높아져요')}")
        ph = F.photo("w4u24/glacier", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "녹고 있는 빙하", size=32)
        self.say("빙하가 녹은 물은 바다로",
                 "극지방이나 육지에 있는 빙하가 녹으면 그 물은 강이나 바다로 흘러들어요. 그러면 바닷물의 높이, 해수면이 높아져요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        nt = text_card(["미국 글레이셔 국립 공원의 빙하:", "100여 년 전 100개가 넘었지만", "지금은 20여 개로 줄었어요"], size=30, w=5.8)
        nt.move_to([3.45, 0.3, 0])
        self.say("빙하가 줄었어요",
                 "미국 글레이셔 국립 공원의 빙하는 100여 년 전 100개가 넘었지만 지금은 20여 개로 줄었어요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        st = K.SeaTank(s=0.0125, cx=-0.3, cy=0.1)
        box, grav, isl, hs, tr = st.box(), st.gravel(), st.island(), st.house(), st.tree()
        w = st.water(st.LV[0])
        lab = VGroup(T("자갈 = 육지", 28, INK), T("물 = 바닷물", 28, BLUE)).arrange(DOWN, buff=0.15, aligned_edge=LEFT)
        lab.next_to(box, RIGHT, buff=0.3)
        self.say("해수면 상승 피해 모형실험",
                 "해수면 상승 피해 모형실험에서 수조 안의 자갈은 육지를, 물은 바닷물을 나타내요. 물을 한 컵씩 부어 봐요.")
        self.play(FadeIn(VGroup(box, grav, isl, hs, tr, w)), FadeIn(lab), run_time=0.7)
        for lv in st.LV[1:]:
            self.play(Transform(w, st.water(lv)), run_time=0.8)
        self.settle()
        nt2 = text_card(["해안가가 물에 잠겨 사람과 동식물이 살 수 있는", "육지 면적이 줄어요"], size=30).move_to([0, -2.3, 0])
        self.say(f"육지 면적이 {r_('줄어들어요')}",
                 "물의 높이가 높아지면서 물에 닿지 않는 자갈의 면적이 줄어들었어요. 해수면이 상승하면 해안가가 물에 잠겨 육지가 줄어들고, "
                 "해안 생태계가 파괴되어 많은 생물이 위험에 처해요.")
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("해수면 상승")

    # ── 8. 친환경 기술 ──
    def w_tech(self):
        self.word_intro(8, "친환경 기술", ["기후변화에 대응하기 위해", "숲을 보존하고 친환경 기술을 개발해요"],
                        "마지막 여덟 번째 낱말은 친환경 기술이에요. 친환경 기술.",
                        "기후변화에 대응하기 위해 숲을 보존하고 친환경 기술을 개발해요.",
                        sub_mean=f"기후변화에 {g('대응')}해요")
        ph = F.photo("w4u24/solar_wind", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "태양광 발전 · 풍력 발전", size=30)
        self.say("자연의 힘을 이용한 친환경 에너지",
                 "바람, 물, 태양 빛 등 자연의 힘을 이용한 친환경 에너지를 개발해요. 휘발유 자동차를 대신하는 친환경 자동차를 만드는 "
                 "기술도 개발해요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        rows = VGroup(text_card(["에너지 사용 줄이기"], size=30, w=5.6), text_card(["물 절약하기"], size=30, w=5.6),
                      text_card(["쓰레기 줄이기"], size=30, w=5.6), text_card(["폭염에 대비하기"], size=30, w=5.6))
        rows.arrange(DOWN, buff=0.22).move_to([3.45, 0.3, 0])
        self.say("우리가 생활 속에서 실천할 수 있는 방법",
                 "우리는 생활 속에서 에너지 사용 줄이기, 물 절약하기, 쓰레기 줄이기, 폭염에 대비하기를 실천할 수 있어요.")
        self.play(FadeIn(rows, lag_ratio=0.2), run_time=0.8)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card(["기후변화에 대응하려면 국가, 사회,", f"그리고 {g('우리 모두의 노력')}이 필요해요"], size=38).move_to([0, 0.4, 0])
        self.say(f"{g('우리 모두의 노력')}",
                 "기후변화에 대응하려면 국가, 사회, 그리고 우리 모두의 노력이 필요해요. 작은 행동부터 꾸준히 실천하면 지구의 모습을 "
                 "바꿀 수 있어요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("친환경 기술")


class w4u24(W4U24):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
