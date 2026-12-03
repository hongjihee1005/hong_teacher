"""「과학 낱말 사전」 5학년 2학기 4단원 — 자원과 에너지
(낱말 11개: 자원, 재생 에너지, 태양 에너지, 풍력, 수력, 지열 에너지, 바이오 에너지, 지속가능, 에너지 효율, 에너지 소비 효율 등급, 대기 전력)

바탕: grade5/science/sem2/u4-1 ~ u4-5.html (원본 grade5/science/_build_tb/src2/u4-*.html)
  자원(u4-1 '우리가 생활하거나 물건을 생산할 때 이용하는 물, 나무, 철과 같은 원료를 자원', 물·산림·광물 자원, 한정, 철 약 7억 t),
  재생 에너지(u4-2 '태양 빛, 바람, 물과 같은 자연에서 얻을 수 있고 계속 이용할 수 있는 에너지', 석유·바람, 재생 에너지 마을, 좋은 점·어려운 점),
  태양 에너지 · 풍력 · 수력 · 지열 에너지 · 바이오 에너지(u4-2 이름 카드와 잇기 설명, 소개 카드, 제주 풍력, 지역 고르기),
  지속가능(u4-3 '현재 세대의 필요를 충족하면서도 미래 세대가 사용할 에너지를 보존하는 것', 빈 교실, 놀이판, 세 가지 방법),
  에너지 효율(u4-4 '같은 밝기를 내는 두 전등 가운데 효율이 좋은 전등은 전기를 적게 쓰는 전등', 집 모형 29.8→25.5 · 29.8→27.9),
  에너지 소비 효율 등급(u4-4 '에너지 사용량에 따라 1~5등급으로 표시한 제도… 1등급에 가까울수록…', 냉장고),
  대기 전력(u4-4 '전기 제품의 전원을 끈 상태에서 플러그를 꽂아 두기만 해도 소모되는 전기', 절전 멀티탭).
실제 그림: photos/w5u24/ (WANT.md)
미리보기: MEDIA=media_p/w5u24 ./render.sh w5u24 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w5u24
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, PI, Create, FadeIn, FadeOut, Indicate, Rotate, SurroundingRectangle, Transform,
                   VGroup, linear)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, T, M, g, o
from scikit import RED, clear_stage
import kit_s5u24 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


WORDS = ["자원", "재생 에너지", "태양 에너지", "풍력", "수력", "지열 에너지", "바이오 에너지",
         "지속가능", "에너지 효율", "에너지 소비 효율 등급", "대기 전력"]


class W5U24(WordScene):
    GRADE, SEM = 5, 2
    UNIT = 4
    EP_TITLE = "자원과 에너지"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(WORDS,
                   "오늘은 자원과 에너지 단원의 낱말 열한 개를 배워요. 자원, 재생 에너지, 태양 에너지, 풍력, 수력, 지열 에너지, "
                   "바이오 에너지, 지속가능, 에너지 효율, 에너지 소비 효율 등급, 대기 전력이에요.",
                   per_row=4)
        self.w_resource()
        self.w_renew()
        self.w_solar()
        self.w_wind()
        self.w_hydro()
        self.w_geo()
        self.w_bio()
        self.compare()
        self.w_sustain()
        self.w_eff()
        self.w_grade()
        self.w_standby()
        self.quiz([
            (["우리가 생활하거나 물건을 생산할 때 이용하는", "물, 나무, 철과 같은 원료"], "ㅈㅇ", "자원",
             "우리가 생활하거나 물건을 생산할 때 이용하는 물, 나무, 철과 같은 원료를 무엇이라고 할까요?", "정답은 자원이에요."),
            (["태양 빛, 바람, 물과 같은 자연에서 얻을 수 있고", "계속 이용할 수 있는 에너지"], "ㅈㅅ ㅇㄴㅈ", "재생 에너지",
             "태양 빛, 바람, 물과 같은 자연에서 얻을 수 있고 계속 이용할 수 있는 에너지는 무엇일까요?", "정답은 재생 에너지예요."),
            (["땅속 깊은 곳의 열을 이용하는 재생 에너지"], "ㅈㅇ ㅇㄴㅈ", "지열 에너지",
             "땅속 깊은 곳의 열을 이용하는 재생 에너지는 무엇일까요?", "정답은 지열 에너지예요."),
            (["전기 제품의 전원을 끈 상태에서", "플러그를 꽂아 두기만 해도 소모되는 전기"], "ㄷㄱ ㅈㄹ", "대기 전력",
             "전기 제품의 전원을 끈 상태에서 플러그를 꽂아 두기만 해도 소모되는 전기는 무엇일까요?", "정답은 대기 전력이에요."),
        ])
        self.closing(f"자원은 {r_('한정')}되어 있어요\n{g('재생 에너지')}와 {o('에너지 절약')}으로 지속가능하게",
                     next_preview="과학 낱말 사전 6학년 · 산과 염기")
        self.wait(0.5)

    # ── 1. 자원 ──
    def w_resource(self):
        self.word_intro(1, "자원", ["우리가 생활하거나 물건을 생산할 때 이용하는", "물, 나무, 철과 같은 원료"],
                        "첫 번째 낱말은 자원이에요. 자원.",
                        "우리가 생활하거나 물건을 생산할 때 이용하는 물, 나무, 철과 같은 원료를 자원이라고 해요.",
                        sub_mean=f"생활과 생산에 이용하는 {o('원료')}")
        row = VGroup()
        for pic, txt in ((K.glass_water(), "물을 마셔요"), (K.book(), "나무로 책을 만들어요"), (K.iron_bar(), "철로 자동차를 만들어요")):
            row.add(K.icard(pic, txt, w=3.8, h=3.0, size=28))
        row.arrange(RIGHT, buff=0.45).move_to([0, 0.2, 0])
        self.say("물, 나무, 철",
                 "목이 마를 때는 물을 마시고, 책을 만들 때는 나무를, 자동차를 만들 때는 철을 이용해요.")
        self.play(FadeIn(row, lag_ratio=0.3), run_time=1.0)
        self.settle()
        clear_stage(self, keep=(self.head,))
        bins = VGroup()
        for name, col, pic, ex in (("물 자원", K.WATER_C, K.water_drop(), ["농사, 설거지, 빨래"]),
                                   ("산림 자원", K.FOREST_C, K.tree(), ["목재, 버섯, 잣 같은 임산물"]),
                                   ("광물 자원", K.MINERAL_C, K.ore_pic(), ["철, 구리 같은 금속", "석탄, 석재"])):
            b = K.res_bin(name, 4.0, 2.6, col, pic=pic, size=34)
            t = VGroup(*[T(x, 26, INK) for x in ex]).arrange(DOWN, buff=0.12)
            if t.width > 3.7:
                t.scale_to_fit_width(3.7)
            t.move_to(b.box.get_center() + DOWN * 0.35)
            bins.add(VGroup(b, t))
        bins.arrange(RIGHT, buff=0.35).move_to([0, 0.25, 0])
        self.say("물 자원, 산림 자원, 광물 자원",
                 "우리는 생활에서 물 자원, 산림 자원, 광물 자원 등 다양한 자원을 이용해요.")
        self.play(FadeIn(bins, lag_ratio=0.3), run_time=1.0)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card([f"물 자원, 산림 자원, 광물 자원은", "다시 만들어지는 데 오랜 시간이 걸리고,", f"양이 {r_('한정')}되어 있어요"],
                       size=36).move_to([0, 0.95, 0])
        nt2 = text_card(["2024년 기준으로 우리나라에 남아 있는 철은 약 7억 t", "계속 캐내어 쓰면 언젠가는 줄어들어요"],
                        size=28).move_to([0, -1.35, 0])
        self.say(f"자원은 양이 {r_('한정')}되어 있어요",
                 "물 자원, 산림 자원, 광물 자원은 다시 만들어지는 데 오랜 시간이 걸리고, 양이 한정되어 있어요. "
                 "2024년 기준으로 우리나라에 남아 있는 철은 약 7억 톤이에요. 숫자가 커 보여도, 계속 캐내어 쓰면 언젠가는 줄어들어요.")
        self.play(FadeIn(nt, scale=0.95), run_time=0.6)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("자원")

    # ── 2. 재생 에너지 ──
    def w_renew(self):
        self.word_intro(2, "재생 에너지", ["태양 빛, 바람, 물과 같은 자연에서 얻을 수 있고", "계속 이용할 수 있는 에너지"],
                        "두 번째 낱말은 재생 에너지예요. 재생 에너지.",
                        "태양 빛, 바람, 물과 같은 자연에서 얻을 수 있고 계속 이용할 수 있는 에너지를 재생 에너지라고 해요.",
                        sub_mean=f"{g('계속')} 이용할 수 있는 에너지")
        a = K.icard(K.fuel_can(), "석유에서 얻는 에너지", w=4.2, h=3.0, size=28).move_to([-3.4, 0.6, 0])
        b = K.icard(K.windmill(1.3, 0.55), "바람에서 얻는 에너지", w=4.2, h=3.0, size=28).move_to([3.4, 0.6, 0])
        ta = T("쓸수록 줄어들어요", 30, RED).next_to(a, DOWN, buff=0.25)
        tb = T("계속 이용해도 줄어들지 않아요", 30, GREEN).next_to(b, DOWN, buff=0.25)
        self.say("석유와 바람, 계속 이용할 수 있는 것은?",
                 "석유와 바람에서 얻는 에너지 가운데 계속 이용할 수 있는 것은 무엇일까요?")
        self.play(FadeIn(a), FadeIn(b), run_time=0.6)
        self.pause_screen(4, "계속 이용할 수 있는 것은?")
        self.say(f"바람은 계속 이용해도 {g('줄어들지 않아요')}",
                 "석유는 땅속에 묻혀 있는 양이 한정되어 있어서 쓸수록 줄어들어요. 바람은 계속 이용해도 줄어들지 않아요.")
        self.play(FadeIn(ta), FadeIn(tb), Indicate(b.box, color=GREEN, scale_factor=1.04), run_time=0.8)
        self.settle()
        clear_stage(self, keep=(self.head,))
        vil = K.village(W=9.4).move_to([-1.85, 0.0, 0])
        vil.scale_to_fit_height(4.3).move_to([-2.0, 0.0, 0])
        nt = text_card(["재생 에너지는", "태양 빛, 바람, 물,", "땅속의 열, 바다, 생물 같은", f"{g('자연')}에서 얻어요"], size=30, w=3.9).move_to([4.6, 0.0, 0])
        self.say(f"재생 에너지는 {g('자연')}에서 얻어요",
                 "재생 에너지에는 태양 에너지, 풍력, 수력, 해양 에너지, 지열 에너지, 바이오 에너지 등이 있어요. "
                 "재생 에너지는 태양 빛, 바람, 물, 땅속의 열, 바다, 생물 같은 자연에서 얻어요.")
        self.play(FadeIn(vil), run_time=0.7)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        good = K.res_bin("좋은 점", 6.0, 3.4, GREEN, size=36)
        hard = K.res_bin("어려운 점", 6.0, 3.4, RED, size=36)
        VGroup(good, hard).arrange(RIGHT, buff=0.5).move_to([0, 0.25, 0])
        gt = VGroup(T("자연에서 얻을 수 있고", 28, INK), T("계속 이용할 수 있어요", 28, INK), T("대기오염이나 기후변화에", 28, INK),
                    T("영향을 적게 줘요", 28, INK)).arrange(DOWN, buff=0.12).move_to(good.box.get_center() + DOWN * 0.3)
        ht = VGroup(T("날씨에 따라 햇빛이나 바람의 양이", 26, INK), T("달라져 항상 일정한 양을", 26, INK), T("얻기 어려워요", 26, INK),
                    T("설치 비용이 많이 들어요", 26, INK)).arrange(DOWN, buff=0.12).move_to(hard.box.get_center() + DOWN * 0.3)
        self.say(f"재생 에너지의 {g('좋은 점')}과 {r_('어려운 점')}",
                 "재생 에너지는 자연에서 얻을 수 있고 계속 이용할 수 있으며, 대기오염이나 기후변화에 영향을 적게 줘요. "
                 "하지만 날씨의 영향을 받아 항상 일정한 양을 얻기 어렵고 설치 비용도 많이 들어요. 어려운 점을 해결하려면 기술 발전이 필요해요.")
        self.play(FadeIn(good), FadeIn(gt), run_time=0.6)
        self.play(FadeIn(hard), FadeIn(ht), run_time=0.6)
        self.settle()
        self.repeat("재생 에너지")

    # ── 3. 태양 에너지 ──
    def w_solar(self):
        self.word_intro(3, "태양 에너지", ["태양 빛이나 태양열을 이용하는", "재생 에너지"],
                        "세 번째 낱말은 태양 에너지예요. 태양 에너지.",
                        "태양 에너지는 태양 빛이나 태양열을 이용하는 재생 에너지예요.",
                        sub_mean=f"태양 {o('빛')}이나 태양{r_('열')}을 이용해요")
        ph = F.photo("w5u24/rooftop_solar", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "지붕 위의 태양 전지판", size=30)
        nt = text_card(["태양 전지판은 빛을 받아", f"{o('전기')}를 만들어요",
                        "건물 지붕, 가로등,", "전자계산기, 인공위성에 써요"], size=30, w=5.6).move_to([3.4, 0.5, 0])
        self.say(f"태양 전지판은 빛을 받아 {o('전기')}를 만들어요",
                 "태양 전지판은 빛을 받아 전기를 만들어요. 건물 지붕, 가로등, 전자계산기, 인공위성에 써요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        sh = K.fit(K.solar_heater(), 4.2, 3.4).move_to([-3.4, 0.2, 0])
        st = T("태양열로 물을 데워요", 30, INK).next_to(sh, DOWN, buff=0.25)
        ds = K.fit(K.desert_sun(), 4.2, 3.0).move_to([3.4, 0.3, 0])
        dt = VGroup(T("햇빛이 강하게 내리쬐는", 28, INK), T("사막 지역", 28, INK)).arrange(DOWN, buff=0.1).next_to(ds, DOWN, buff=0.25)
        self.say("태양열로 물을 데우기도 해요",
                 "태양 에너지는 태양의 열로 물을 데우기도 해요. 햇빛이 강하게 내리쬐고 기온이 매우 높은 사막 지역에서는 태양 에너지를 개발하면 좋아요.")
        self.play(FadeIn(sh), FadeIn(st), run_time=0.6)
        self.play(FadeIn(ds), FadeIn(dt), run_time=0.6)
        self.settle()
        self.repeat("태양 에너지")

    # ── 4. 풍력 ──
    def w_wind(self):
        self.word_intro(4, "풍력", ["바람으로 발전기를 돌려", "전기를 만드는 재생 에너지"],
                        "네 번째 낱말은 풍력이에요. 풍력.",
                        "풍력은 바람으로 발전기를 돌려 전기를 만드는 재생 에너지예요.",
                        sub_mean=f"{o('바람')}으로 발전기를 돌려요")
        wm = K.windmill(2.6, 1.05).move_to([-3.4, 0.2, 0])
        wind = VGroup(*[K.smooth([(-6.4, y), (-5.9, y + 0.12), (-5.4, y)], "#7FA6C0", 5) for y in (1.1, 0.5)])
        nt = text_card([f"풍력의 ‘풍’은 {o('바람')}을 뜻해요", "바람이 발전기 날개를 돌려", "전기를 만들어요"], size=32, w=5.6).move_to([3.4, 0.3, 0])
        self.say(f"풍력의 풍은 {o('바람')}을 뜻해요",
                 "풍력의 풍은 바람을 뜻해요. 바람이 발전기의 날개를 돌려 전기를 만들어요.")
        self.play(FadeIn(wm), FadeIn(wind), run_time=0.6)
        self.play(Rotate(wm.rotor, angle=-4 * PI, about_point=wm.rotor.get_center()), FadeIn(nt), run_time=3.0, rate_func=linear)
        self.settle()
        clear_stage(self, keep=(self.head,))
        isl = K.fit(K.island_wind(), 5.6, 3.4).move_to([-3.2, 0.3, 0])
        it = T("제주특별자치도의 풍력 발전기", 28, INK).next_to(isl, DOWN, buff=0.2)
        nt2 = text_card(["제주특별자치도에", "풍력 발전기가 많은 까닭은?", f"{o('바람이 많이 부는')} 지역이기 때문이에요"],
                        size=30, w=5.8).move_to([3.4, 0.3, 0])
        self.say(f"{o('바람이 많이 부는')} 곳에 풍력 발전기를 세워요",
                 "제주특별자치도에 풍력 발전기가 많은 까닭은 바람이 많이 부는 지역이기 때문이에요. "
                 "섬이라 바다로 둘러싸여 있고 바람이 많이 부는 지역에서는 풍력을 개발하면 좋아요.")
        self.play(FadeIn(isl), FadeIn(it), run_time=0.6)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("풍력")

    # ── 5. 수력 ──
    def w_hydro(self):
        self.word_intro(5, "수력", ["높은 곳에서 낮은 곳으로 떨어지는", "물의 흐름을 이용하는 재생 에너지"],
                        "다섯 번째 낱말은 수력이에요. 수력.",
                        "수력은 높은 곳에서 낮은 곳으로 떨어지는 물의 흐름을 이용하는 재생 에너지예요.",
                        sub_mean=f"떨어지는 {b_('물의 흐름')}을 이용해요")
        ph = F.photo("w5u24/dam", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "댐과 수력 발전소", size=30)
        d = K.fit(K.dam(), 4.0, 2.4).move_to([3.4, 1.05, 0])
        nt = text_card([f"수력의 ‘수’는 {b_('물')}을 뜻해요", "댐에 모인 물이 떨어지는 힘으로", "전기를 만들어요"], size=28, w=5.6).move_to([3.4, -1.15, 0])
        self.say(f"수력의 수는 {b_('물')}을 뜻해요",
                 "수력의 수는 물을 뜻해요. 댐에 모인 물이 높은 곳에서 낮은 곳으로 떨어지는 힘으로 전기를 만들어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(d), FadeIn(nt), run_time=0.6)
        self.settle()
        self.repeat("수력")

    # ── 6. 지열 에너지 ──
    def w_geo(self):
        self.word_intro(6, "지열 에너지", ["땅속 깊은 곳의 열을 이용하는", "재생 에너지"],
                        "여섯 번째 낱말은 지열 에너지예요. 지열 에너지.",
                        "지열 에너지는 땅속 깊은 곳의 열을 이용하는 재생 에너지예요.",
                        sub_mean=f"{r_('땅속')} 깊은 곳의 열")
        gp = K.fit(K.geo_power(), 3.6, 4.2).move_to([-3.4, 0.1, 0])
        nt = text_card([f"지열의 ‘지’는 {o('땅')}을 뜻해요", "땅속의 열을 이용하여", "전기를 생산하거나",
                        f"{o('냉난방')}에 활용해요"], size=32, w=5.6).move_to([3.0, 0.3, 0])
        self.say(f"땅속의 열로 전기를 만들고 {o('냉난방')}에 써요",
                 "지열의 지는 땅을 뜻해요. 지열 에너지는 땅속의 열을 이용하여 전기를 생산하거나 냉난방에 활용해요.")
        self.play(FadeIn(gp), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        self.repeat("지열 에너지")

    # ── 7. 바이오 에너지 ──
    def w_bio(self):
        self.word_intro(7, "바이오 에너지", ["식물과 가축의 분뇨, 음식물 쓰레기 등을", "이용하는 재생 에너지"],
                        "일곱 번째 낱말은 바이오 에너지예요. 바이오 에너지.",
                        "바이오 에너지는 나무, 풀 같은 식물과 가축의 분뇨, 음식물 쓰레기를 이용하는 재생 에너지예요.",
                        sub_mean=f"바이오는 {g('생물')}과 관련 있어요")
        bf = K.fit(K.bio_farm(), 5.6, 2.6).move_to([-3.2, 0.6, 0])
        bt = T("가축의 분뇨 → 바이오가스", 30, INK).next_to(bf, DOWN, buff=0.3)
        nt = text_card(["홍천 친환경 에너지 타운은", "가축의 분뇨와 음식물 쓰레기로", f"{g('바이오가스')}를 만들고,", "남은 것은 퇴비로 써요"],
                       size=30, w=5.4).move_to([3.5, 0.3, 0])
        self.say(f"버려지는 것으로 {g('바이오가스')}를 만들어요",
                 "강원특별자치도 홍천의 친환경 에너지 타운은 가축의 분뇨와 음식물 쓰레기로 바이오가스를 만들고, 남은 것은 퇴비로 써요. "
                 "버려지는 폐기물을 자원으로 활용할 수 있어요.")
        self.play(FadeIn(bf), FadeIn(bt), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        self.repeat("바이오 에너지")

    # ── 재생 에너지 견주어 봐요 ──
    def compare(self):
        self.section("재생 에너지 견주기")
        rows = VGroup()
        for pic, name, how in ((K.sun_hot(0.5), "태양 에너지", "태양 빛이나 태양열"),
                               (K.windmill(1.0, 0.4), "풍력", "바람"),
                               (K.dam(), "수력", "떨어지는 물의 흐름"),
                               (K.sea_power(), "해양 에너지", "밀물과 썰물, 파도, 바닷물의 흐름"),
                               (K.geo_power(), "지열 에너지", "땅속 깊은 곳의 열"),
                               (K.bio_farm(), "바이오 에너지", "식물, 가축의 분뇨, 음식물 쓰레기")):
            p = K.fit(pic, 1.0, 0.8)
            nm = T(name, 30, ORANGE)
            hw = T(how, 26, INK)
            box = K.R(6.3, 1.05, "#FFFDF8", rad=0.14, stroke=SOFT, sw=3)
            p.move_to(box.get_left() + RIGHT * 0.7)
            nm.next_to(p, RIGHT, buff=0.25).align_to(box, UP).shift(DOWN * 0.12)
            hw.next_to(nm, DOWN, buff=0.08, aligned_edge=LEFT)
            if hw.get_right()[0] > box.get_right()[0] - 0.15:
                hw.scale_to_fit_width(box.get_right()[0] - 0.15 - hw.get_left()[0])
                hw.next_to(nm, DOWN, buff=0.08, aligned_edge=LEFT)
            rows.add(VGroup(box, p, nm, hw))
        grid = VGroup(VGroup(*rows[:3]).arrange(DOWN, buff=0.2), VGroup(*rows[3:]).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=0.35)
        grid.move_to([0, 0.15, 0])
        self.say("무엇을 이용하는지 견주어 봐요",
                 "재생 에너지마다 무엇을 이용하는지 견주어 봐요. 태양 에너지는 태양 빛이나 태양열, 풍력은 바람, 수력은 떨어지는 물의 흐름을 이용해요. "
                 "해양 에너지는 밀물과 썰물, 파도, 바닷물의 흐름을, 지열 에너지는 땅속 깊은 곳의 열을, "
                 "바이오 에너지는 식물, 가축의 분뇨, 음식물 쓰레기를 이용해요.")
        self.play(FadeIn(grid, lag_ratio=0.2), run_time=1.6)
        self.settle()
        clear_stage(self)

    # ── 8. 지속가능 ──
    def w_sustain(self):
        self.word_intro(8, "지속가능", ["현재 세대의 필요를 충족하면서도", "미래 세대가 사용할 에너지를 보존하는 것"],
                        "여덟 번째 낱말은 지속가능이에요. 지속가능.",
                        "지속가능은 현재 세대의 필요를 충족하면서도 미래 세대가 사용할 에너지를 보존하는 거예요.",
                        sub_mean=f"{o('미래 세대')}의 에너지를 보존해요")
        room = K.classroom().move_to([-1.9, 0.15, 0])
        room.scale_to_fit_width(8.6).move_to([-2.0, 0.15, 0])
        nt = text_card(["사람이 없는 교실의", "전기 기구를 꺼요", f"{o('불필요한')} 에너지 사용을", "줄여야 하기 때문이에요"],
                       size=28, w=4.0).move_to([4.75, 0.15, 0])
        self.say("사람이 없는 교실의 전기 기구를 꺼요",
                 "모두 이동 수업을 가서 교실이 비었어요. 사람이 없는 교실의 전기 기구를 꺼야 하는 까닭은 불필요한 에너지 사용을 줄여야 하기 때문이에요.")
        self.play(FadeIn(room), run_time=0.6)
        off = K.classroom(on=set()).move_to(room).scale_to_fit_width(room.width).move_to(room)
        self.play(Transform(room, off), FadeIn(nt), run_time=1.2)
        self.settle()
        clear_stage(self, keep=(self.head,))
        good = K.res_bin("지속가능하게 이용하는 예", 6.1, 3.6, GREEN, pic=K.ladder(), size=30)
        bad = K.res_bin("지속가능하게 이용하지 않은 예", 6.1, 3.6, RED, pic=K.slide(), size=30)
        VGroup(good, bad).arrange(RIGHT, buff=0.4).move_to([0, 0.25, 0])
        gt = VGroup(*[T(x, 25, INK) for x in ("냉난방을 할 때 적정 온도를 유지해요", "수력, 풍력과 같은 재생 에너지를 이용해요",
                                               "가까운 곳은 걷거나 자전거를 이용해요")]).arrange(DOWN, buff=0.2)
        bt = VGroup(*[T(x, 25, INK) for x in ("창문을 열고 난방을 해서 에너지를 낭비해요", "빈방에 조명을 켜서 에너지를 낭비해요",
                                               "가까운 거리도 항상 자동차를 타고 가요")]).arrange(DOWN, buff=0.2)
        for t, b in ((gt, good), (bt, bad)):
            if t.width > 5.7:
                t.scale_to_fit_width(5.7)
            t.move_to(b.box.get_center() + DOWN * 0.35)
        self.say(f"{g('지속가능')}하게 이용하는 예와 그렇지 않은 예",
                 "냉난방을 할 때 적정 온도를 유지하고, 수력, 풍력과 같은 재생 에너지를 이용하고, 가까운 곳은 걷거나 자전거를 이용하는 것은 "
                 "에너지를 지속가능하게 이용하는 예예요. 창문을 열고 난방을 하거나, 빈방에 조명을 켜 두거나, 가까운 거리도 항상 자동차를 타는 것은 "
                 "에너지를 낭비하는 예예요.")
        self.play(FadeIn(good), FadeIn(gt), run_time=0.6)
        self.play(FadeIn(bad), FadeIn(bt), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        cards = VGroup()
        for pic, txt in ((K.solar_panel(1.6), "재생 에너지를\n얻어요"), (K.eco_car(1.6), "친환경 기술을\n개발해요"),
                         (K.plug(True), "불필요한 에너지\n사용을 줄여요")):
            cards.add(K.icard(pic, txt, w=3.9, h=3.3, size=30))
        cards.arrange(RIGHT, buff=0.4).move_to([0, 0.2, 0])
        self.say("지속가능하게 이용하는 세 가지 방법",
                 "에너지를 지속가능하게 이용하려고 우리는 태양 빛, 바람, 물 등 재생 가능한 자원으로부터 재생 에너지를 얻고, "
                 "환경을 덜 오염시키고 에너지 사용량을 줄이는 친환경 기술을 개발해요. 또 일상생활에서 불필요한 에너지 사용을 줄이도록 노력해야 해요.")
        self.play(FadeIn(cards, lag_ratio=0.3), run_time=1.0)
        self.settle()
        self.repeat("지속가능")

    # ── 9. 에너지 효율 ──
    def w_eff(self):
        self.word_intro(9, "에너지 효율", ["같은 밝기를 내는 두 전등 가운데", "전기를 적게 쓰는 전등이 효율이 좋아요"],
                        "아홉 번째 낱말은 에너지 효율이에요. 에너지 효율.",
                        "같은 밝기를 내는 두 전등 가운데 전기를 적게 쓰는 전등이 효율이 좋은 전등이에요. 같은 일을 하면서 에너지를 적게 쓸수록 에너지 효율이 높아요.",
                        sub_mean=f"같은 일, {g('적은')} 에너지")
        h1 = K.model_house(bub=1, temp="29.8 °C", name="단열하지 않은 집", w=3.4).move_to([-4.6, 0.25, 0])
        h2 = K.model_house(bub=2, wood=True, clay=True, temp="29.8 °C", name="단열을 한 집", w=3.4).move_to([-1.2, 0.25, 0])
        gr = K.temp_lines(W=4.6, H=3.0).move_to([3.7, 0.35, 0])
        self.say("두 집 모형 안의 온도를 재요",
                 "두 집 모형을 손난로로 5분 동안 데운 뒤 손난로를 빼고 1분 간격으로 집 모형 안의 온도를 재요. "
                 "한 집 모형에는 뽁뽁이를 한 장 더 붙이고 우드록과 색점토로 단열을 했어요.")
        self.play(FadeIn(h1), FadeIn(h2), run_time=0.6)
        self.play(FadeIn(VGroup(gr[0], gr[1], gr[2], gr[3])), run_time=0.5)
        self.play(Create(gr.l1), Create(gr.l2), FadeIn(gr.d1), FadeIn(gr.d2),
                  Transform(h1.temp, K.temp_text("25.5 °C", h1.disp)), Transform(h2.temp, K.temp_text("27.9 °C", h2.disp)),
                  run_time=2.4)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card([f"단열하지 않은 집: 29.8 − 25.5 = {r_('4.3 °C')}", f"단열을 한 집: 29.8 − 27.9 = {b_('1.9 °C')}"],
                       size=34).move_to([0, 1.05, 0])
        nt2 = text_card(["단열이 잘되게 집을 지으면", f"{g('에너지 효율')}을 높일 수 있어요"], size=40).move_to([0, -1.2, 0])
        self.say(f"단열을 한 집은 온도가 {b_('천천히')} 낮아졌어요",
                 "처음 온도에서 5분 뒤의 온도를 빼면 단열하지 않은 집 모형은 4.3도, 단열을 한 집 모형은 1.9도 낮아졌어요. "
                 "단열을 하면 집 안의 온도가 잘 유지되어 에너지를 더 효율적으로 이용할 수 있어요. 단열이 잘되게 집을 지으면 에너지 효율을 높일 수 있어요.")
        self.play(FadeIn(nt), run_time=0.6)
        self.play(FadeIn(nt2, scale=0.95), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        eh = K.eco_house(W=8.2).move_to([-2.3, 0.0, 0])
        nt3 = text_card(["단열재, 이중창, 차양, 열 교환기는", "에너지가 빠져나가지 않게 막고,",
                         "태양 빛과 지열 설비는", "에너지를 직접 만들어요"], size=26, w=4.6).move_to([4.4, 0.0, 0])
        self.say("에너지를 효율적으로 이용하는 집",
                 "에너지를 효율적으로 이용하는 집에서 단열재, 이중창, 차양, 열 교환기는 에너지가 빠져나가지 않게 막고, "
                 "태양 빛과 지열 설비는 에너지를 직접 만들어요.")
        self.play(FadeIn(eh), run_time=0.6)
        self.play(FadeIn(nt3), run_time=0.5)
        self.settle()
        self.repeat("에너지 효율")

    # ── 10. 에너지 소비 효율 등급 ──
    def w_grade(self):
        self.word_intro(10, "에너지 소비 효율 등급", ["에너지 사용량에 따라", "1~5등급으로 표시한 제도"],
                        "열 번째 낱말은 에너지 소비 효율 등급이에요. 에너지 소비 효율 등급.",
                        "에너지 소비 효율 등급은 에너지 사용량에 따라 1등급에서 5등급으로 표시한 제도예요.",
                        sub_mean=f"{o('1~5등급')}으로 표시해요", head_size=50)
        gl = K.grade_label(pick=1, w=3.6).scale(1.15).move_to([-3.4, 0.2, 0])
        nt = text_card([f"{g('1등급')}에 가까울수록", "에너지 소비 효율 등급이 높아요"], size=32, w=5.8).move_to([3.3, 1.0, 0])
        nt2 = text_card(["크기가 같은 두 냉장고 가운데", f"{g('1등급 냉장고')}가", "에너지를 더 절약할 수 있어요"], size=30, w=5.8).move_to([3.3, -1.1, 0])
        self.say(f"{g('1등급')}에 가까울수록 등급이 높아요",
                 "1등급에 가까울수록 에너지 소비 효율 등급이 높아요. 크기가 같은 두 냉장고 가운데 1등급 냉장고가 에너지를 더 절약할 수 있어요.")
        self.play(FadeIn(gl), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("에너지 소비 효율 등급")

    # ── 11. 대기 전력 ──
    def w_standby(self):
        self.word_intro(11, "대기 전력", ["전기 제품의 전원을 끈 상태에서", "플러그를 꽂아 두기만 해도 소모되는 전기"],
                        "열한 번째 낱말은 대기 전력이에요. 대기 전력.",
                        "대기 전력은 전기 제품의 전원을 끈 상태에서 플러그를 꽂아 두기만 해도 소모되는 전기예요.",
                        sub_mean=f"꺼도 {r_('꽂아 두면')} 쓰이는 전기")
        p1 = K.fit(K.plug(False), 3.0, 1.6).move_to([-4.3, 1.0, 0])
        t1 = T("꽂아 둠: 대기 전력이 쓰여요", 28, RED).next_to(p1, DOWN, buff=0.2)
        p2 = K.fit(K.plug(True), 3.0, 1.6).move_to([-4.3, -1.0, 0])
        t2 = T("뽑음: 대기 전력이 없어요", 28, GREEN).next_to(p2, DOWN, buff=0.2)
        mt = K.fit(K.multitap(), 3.6, 1.0).move_to([2.6, 1.25, 0])
        nt = text_card(["쓰지 않는 전기 기구의", f"{o('플러그를 뽑거나')}", f"{o('절전 멀티탭')}을 써요"], size=32, w=5.6).move_to([2.6, -0.6, 0])
        self.say(f"쓰지 않을 때는 {o('플러그를 뽑아요')}",
                 "전원을 꺼도 플러그를 꽂아 두면 대기 전력이 쓰여요. 쓰지 않는 전기 기구의 플러그를 뽑거나 절전 멀티탭을 쓰면 "
                 "에너지를 효율적으로 이용할 수 있어요.")
        self.play(FadeIn(p1), FadeIn(t1), run_time=0.5)
        self.play(FadeIn(p2), FadeIn(t2), run_time=0.5)
        self.play(FadeIn(mt), FadeIn(nt), run_time=0.6)
        self.settle()
        self.repeat("대기 전력")
