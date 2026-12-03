"""「과학 낱말 사전」 6학년 1학기 3단원 — 식물의 구조와 기능
(낱말 10개: 세포, 세포막, 핵, 세포벽, 뿌리털, 광합성, 기공, 증산 작용, 꽃가루받이, 열매)

바탕: grade6/science/sem1/u3-1 ~ u3-7.html (원본 grade6/science/_build_tb/src/u3-*.html)
  세포·세포막·핵·세포벽(u3-1 '생물은 … 모두 세포라는 기본 단위로 이루어져 있어요', 정리 '세포는 세포막으로 둘러싸여 있고 …'),
  뿌리털(u3-2 파 실험·정리), 줄기(u3-3 백합 붉은 색소), 광합성(u3-4 포일·아이오딘 용액), 기공·증산 작용(u3-5),
  꽃가루받이·열매(u3-6), 기관의 연결(u3-7).
실제 그림: photos/w6u13/ (WANT.md)
미리보기: MEDIA=media_p/w6u13 ./render.sh w6u13 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w6u13
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, Indicate, Transform, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, T, M, g, o
from scikit import RED, clear_stage
import kit_s6u13 as K
import kit_s5u24 as Q
import firstkit as F
from kit_w3u2 import HEAD_Y, WordScene, text_card


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


WORDS = ["세포", "세포막", "핵", "세포벽", "뿌리털", "광합성", "기공", "증산 작용", "꽃가루받이", "열매"]


def photo_or(name, width, fallback):
    p = os.path.join(os.path.dirname(HERE), "photos", name + ".jpg")
    if os.path.exists(p):
        return F.photo(name, width=width)
    fallback.frame = fallback
    return fallback


class W6U13(WordScene):
    GRADE, SEM = 6, 1
    UNIT = 3
    EP_TITLE = "식물의 구조와 기능"
    OUT_DIR = HERE

    def word_intro(self, i, word, mean_lines, narr_word, narr_mean, sub_mean=None, head_size=58, mean_size=44, mean_y=-1.15):
        """세 줄 뜻(꽃가루받이)은 글자를 줄여 낱말과 겹치지 않게"""
        self.section(f"낱말 {i}")
        num = T(f"낱말 {i}", 36, SOFT)
        big = T(word, 120, self.accent)
        if big.width > 12.5:
            big.scale_to_fit_width(12.5)
        top = VGroup(num, big).arrange(DOWN, buff=0.25).move_to([0, 1.35, 0])
        card = text_card(mean_lines, size=mean_size).move_to([0, mean_y, 0])
        self.say(o(word), narr_word)
        self.play(FadeIn(num), FadeIn(big, scale=0.8), run_time=0.8)
        self.say(sub_mean or mean_lines[0], narr_mean)
        self.play(FadeIn(card, shift=UP * 0.2), run_time=0.7)
        self.settle()
        head = T(word, head_size, self.accent).move_to([0, HEAD_Y, 0])
        self.play(FadeOut(num), FadeOut(card), Transform(big, head), run_time=0.7)
        self.head = big
        return big

    def construct(self):
        self.opening()
        self.today(WORDS,
                   "오늘은 식물의 구조와 기능 단원의 낱말 열 개를 배워요. 세포, 세포막, 핵, 세포벽, 뿌리털, "
                   "광합성, 기공, 증산 작용, 꽃가루받이, 열매예요.",
                   per_row=5)
        self.w_cell()
        self.w_membrane()
        self.w_nucleus()
        self.w_wall()
        self.w_roothair()
        self.stem()
        self.w_photo()
        self.w_stoma()
        self.w_transp()
        self.w_pollin()
        self.w_fruit()
        self.connect()
        self.quiz([
            (["생물을 이루는 기본 단위"], "ㅅㅍ", "세포",
             "생물을 이루는 기본 단위는 무엇일까요?", "정답은 세포예요."),
            (["식물이 빛을 이용해", "이산화 탄소와 물로 양분을 만드는 것"], "ㄱㅎㅅ", "광합성",
             "식물이 빛을 이용해 이산화 탄소와 물로 양분을 만드는 것은 무엇일까요?", "정답은 광합성이에요."),
            (["잎에 도달한 물의 일부가 수증기가 되어", "식물 밖으로 빠져나가는 것"], "ㅈㅅ ㅈㅇ", "증산 작용",
             "식물의 잎에 도달한 물의 일부가 수증기가 되어 식물 밖으로 빠져나가는 것은 무엇일까요?", "정답은 증산 작용이에요."),
            (["수술의 꽃가루가", "암술에 옮겨 붙는 과정"], "ㄲㄱㄹㅂㅇ", "꽃가루받이",
             "수술에 있는 꽃가루가 암술에 옮겨 붙는 과정은 무엇일까요?", "정답은 꽃가루받이예요."),
        ])
        self.closing(f"식물은 {o('세포')}로 이루어져 있고\n뿌리, 줄기, 잎, 꽃은 서로 {g('연결')}되어 있어요",
                     next_preview="과학 낱말 사전 6학년 1학기 · 지구의 운동")
        self.wait(0.5)

    # ── 1. 세포 ──
    def w_cell(self):
        self.word_intro(1, "세포", ["생물을 이루는 기본 단위"],
                        "첫 번째 낱말은 세포예요. 세포.",
                        "생물은 크기와 생김새가 각각 다르지만 모두 세포라는 기본 단위로 이루어져 있어요.",
                        sub_mean=f"생물을 이루는 {o('기본 단위')}")
        tw = K.tower(3.2).move_to([-3.4, 0.2, 0])
        tt = T("첨성대는 돌로 이루어져 있어요", 28, INK).next_to(tw, DOWN, buff=0.2)
        cv = K.cell_view("onion", 1.6).move_to([3.0, 0.3, 0])
        ct = T("생물은 세포로 이루어져 있어요", 28, INK).next_to(cv, DOWN, buff=0.2)
        self.say(f"생물은 {o('세포')}로 이루어져 있어요",
                 "첨성대가 돌로 이루어진 것처럼, 생물은 모두 세포라는 기본 단위로 이루어져 있어요. "
                 "세포는 대부분 크기가 매우 작아 현미경을 사용해야 관찰할 수 있어요.")
        self.play(FadeIn(tw), FadeIn(tt), run_time=0.6)
        self.play(FadeIn(cv), FadeIn(ct), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ms = K.microscope(4.2).move_to([-4.0, -0.1, 0])
        v1 = K.cell_view("onion", 1.35).move_to([0.3, 0.35, 0])
        v2 = K.cell_view("leaf", 1.35).move_to([3.9, 0.35, 0])
        l1 = T("양파 표피세포", 26, INK).next_to(v1, DOWN, buff=0.2)
        l2 = T("사철나무잎 표피세포", 26, INK).next_to(v2, DOWN, buff=0.2)
        self.say("현미경으로 식물 세포를 관찰해요",
                 "광학 현미경으로 양파 표피세포와 사철나무잎 표피세포를 관찰해요. "
                 "하나의 생물을 구성하는 세포는 종류에 따라 크기와 모양이 다양해요.")
        self.play(FadeIn(ms), run_time=0.5)
        self.play(FadeIn(v1), FadeIn(l1), FadeIn(v2), FadeIn(l2), run_time=0.7)
        self.settle()
        self.repeat("세포")

    def _cell(self, hi=None, at=(-3.0, -0.1)):
        c = K.plant_cell(3.4).move_to([at[0], at[1], 0])
        return c

    # ── 2. 세포막 ──
    def w_membrane(self):
        self.word_intro(2, "세포막", ["세포를 둘러싸고 있는 막"],
                        "두 번째 낱말은 세포막이에요. 세포막.",
                        "세포는 세포막으로 둘러싸여 있어요.",
                        sub_mean=f"세포를 {o('둘러싸요')}")
        c = self._cell()
        p = K.pointer(c.pt("mem"), (2.6, 1.0), "세포막", ORANGE, 32)
        self.say(f"세포를 둘러싼 {o('세포막')}",
                 "세포의 가장자리를 세포막이 둘러싸고 있어요. 세포막은 세포 안과 밖을 나누어요.")
        self.play(FadeIn(c), run_time=0.5)
        self.play(FadeIn(p), Indicate(c.mem, color=ORANGE, scale_factor=1.03), run_time=0.9)
        self.settle()
        self.repeat("세포막")

    # ── 3. 핵 ──
    def w_nucleus(self):
        self.word_intro(3, "핵", ["세포막 안에 있는 둥근 부분"],
                        "세 번째 낱말은 핵이에요. 핵.",
                        "세포는 세포막으로 둘러싸여 있고, 그 안에는 둥근 핵이 있어요.",
                        sub_mean=f"그 안의 {o('둥근')} 부분")
        c = self._cell()
        p = K.pointer(c.pt("nuc"), (2.6, 0.2), "핵", "#6A3D8F", 32)
        self.say(f"세포 안의 둥근 {o('핵')}",
                 "세포막 안에 있는 둥근 부분이 핵이에요. 현미경으로 본 양파 표피세포에서도 둥근 핵을 찾을 수 있어요.")
        self.play(FadeIn(c), run_time=0.5)
        self.play(FadeIn(p), Indicate(c.nuc, color="#6A3D8F"), run_time=0.9)
        self.settle()
        self.repeat("핵")

    # ── 4. 세포벽 ──
    def w_wall(self):
        self.word_intro(4, "세포벽", ["식물 세포에서", "세포막의 바깥쪽을 둘러싸고 있는 것"],
                        "네 번째 낱말은 세포벽이에요. 세포벽.",
                        "식물 세포는 세포벽이 세포막의 바깥쪽을 둘러싸고 있어요.",
                        sub_mean=f"세포막의 {o('바깥쪽')}")
        c = self._cell()
        p1 = K.pointer(c.pt("wall"), (2.6, -1.2), "세포벽", GREEN, 32)
        p2 = K.pointer(c.pt("mem"), (2.6, 0.5), "세포막", ORANGE, 30)
        p3 = K.pointer(c.pt("nuc"), (2.6, 1.6), "핵", "#6A3D8F", 30)
        self.say(f"식물 세포의 {g('세포벽')}",
                 "식물 세포는 세포막 바깥쪽을 세포벽이 한 번 더 둘러싸고 있어요. 식물 세포에는 세포벽, 세포막, 핵이 있어요.")
        self.play(FadeIn(c), run_time=0.5)
        self.play(FadeIn(p1), Indicate(c.wall, color=GREEN, scale_factor=1.03), run_time=0.9)
        self.play(FadeIn(p2), FadeIn(p3), run_time=0.6)
        self.settle()
        self.repeat("세포벽")

    # ── 5. 뿌리털 ──
    def w_roothair(self):
        self.word_intro(5, "뿌리털", ["뿌리에 있는 솜털처럼 가는 털"],
                        "다섯 번째 낱말은 뿌리털이에요. 뿌리털.",
                        "뿌리에는 솜털처럼 가는 뿌리털이 있어 물을 잘 흡수할 수 있어요.",
                        sub_mean=f"물을 잘 {o('흡수')}해요")
        c1 = K.Cylinder(x=-3.6, y=-2.2, h=3.2, w=1.0, level=0.8)
        c2 = K.Cylinder(x=-1.2, y=-2.2, h=3.2, w=1.0, level=0.8)
        on1 = K.green_onion(2.4, root=True).shift([-3.6, c1.y_of(0.55), 0])
        on2 = K.green_onion(2.4, root=False).shift([-1.2, c2.y_of(0.55), 0])
        l1 = T("뿌리가 있는 파", 24, INK).move_to([-3.6, 1.95, 0])
        l2 = T("뿌리를 자른 파", 24, INK).move_to([-1.2, 1.95, 0])
        self.say("뿌리가 있는 파와 뿌리를 자른 파",
                 "뿌리가 있는 파와 뿌리를 자른 파를 물이 담긴 눈금실린더에 꽂아 두고 물의 양을 비교해요.")
        self.play(FadeIn(c1.group), FadeIn(c2.group), FadeIn(on1), FadeIn(on2), FadeIn(l1), FadeIn(l2), run_time=0.7)
        self.play(Transform(c1.water, c1.water_at(0.45)), Transform(c2.water, c2.water_at(0.74)), run_time=1.6)
        t = text_card([f"뿌리가 있는 파 쪽 물이 {o('더 많이')} 줄었어요", "뿌리는 물을 흡수해요"], size=28, w=6.0).move_to([3.4, 0.6, 0])
        self.say(f"뿌리는 물을 {o('흡수')}해요",
                 "뿌리가 있는 파가 있는 눈금실린더 속 물의 양이 더 많이 줄어든 것으로 보아, 뿌리가 물을 흡수한다는 것을 알 수 있어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.settle()
        t2 = text_card(["뿌리는 식물이 쓰러지지 않도록 지지하고", "당근·고구마는 뿌리에 양분을 저장해요"], size=24, w=6.0).move_to([3.4, -1.3, 0])
        self.say("뿌리가 하는 일",
                 "뿌리는 땅속 깊이 뻗어 식물이 쓰러지지 않도록 지지하고, 당근이나 고구마와 같은 식물은 뿌리에 양분을 저장하기도 해요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("뿌리털")

    # 줄기(낱말 사이 이어 주기)
    def stem(self):
        self.section("줄기가 하는 일")
        ly0 = K.lily(3.6, 0.0).shift([-4.2, -2.1, 0])
        fl = K.flask(1.5).shift([-4.2, -2.25, 0])
        ly1 = K.lily(3.6, 1.0).shift([-4.2, -2.1, 0])
        cs = K.stem_cross(0.9, 1.0).move_to([-0.6, 0.6, 0])
        cl = K.stem_long(0.8, 2.2, 1.0).move_to([1.3, 0.4, 0])
        t1 = T("가로로 자른 단면", 22, INK).next_to(cs, DOWN, buff=0.15)
        t2 = T("세로로 자른 단면", 22, INK).next_to(cl, DOWN, buff=0.15)
        tx = text_card(["줄기에는 물이 이동하는", f"{b_('통로')}가 있어요"], size=28, w=4.4).move_to([4.6, 0.6, 0])
        self.say(f"줄기에는 물이 이동하는 {b_('통로')}",
                 "붉은 색소를 탄 물에 백합을 꽂아 두면 줄기의 일부분이 붉게 물들어요. "
                 "줄기에는 물이 이동하는 통로가 있고, 뿌리에서 흡수한 물은 이 통로를 통해 잎이나 꽃 등으로 이동해요.")
        self.play(FadeIn(fl), FadeIn(ly0), run_time=0.5)
        self.play(Transform(ly0, ly1), run_time=1.4)
        self.play(FadeIn(cs), FadeIn(t1), FadeIn(cl), FadeIn(t2), run_time=0.6)
        self.play(FadeIn(tx), run_time=0.4)
        self.settle()
        clear_stage(self)
        self.head = None

    # ── 6. 광합성 ──
    def w_photo(self):
        self.word_intro(6, "광합성", ["식물이 빛을 이용해", "이산화 탄소와 물로 양분을 만드는 것"],
                        "여섯 번째 낱말은 광합성이에요. 광합성.",
                        "식물이 빛을 이용해 이산화 탄소와 물로 양분을 만드는 것을 광합성이라고 해요. 광합성은 주로 잎에서 가장 활발하게 일어나요.",
                        sub_mean=f"{o('빛')}으로 양분을 만들어요")
        lf1 = K.leaf_part(1.5).move_to([-4.0, 0.3, 0])
        lf2 = K.leaf_part(1.5).move_to([-1.2, 0.3, 0])
        fo = K.foil(1.5, 2.3).move_to(lf2)
        a = T("햇빛을 받은 잎", 24, INK).move_to([-4.0, -1.6, 0])
        b = T("포일을 씌운 잎", 24, INK).move_to([-1.2, -1.6, 0])
        self.say("포일을 씌운 잎과 씌우지 않은 잎",
                 "잎 하나에만 알루미늄 포일을 씌워 햇빛을 받은 잎과 받지 못한 잎을 비교해요. "
                 "하루 뒤 두 잎을 따서 아이오딘-아이오딘화 칼륨 용액을 떨어뜨려요.")
        self.play(FadeIn(lf1), FadeIn(lf2), FadeIn(a), FadeIn(b), run_time=0.5)
        self.play(FadeIn(fo), run_time=0.5)
        self.settle()
        self.play(FadeOut(fo), run_time=0.4)
        self.play(lf1.animate.set_fill(K.IODINE, 1), lf2.animate.set_fill(K.PALE_LEAF, 1), run_time=1.0)
        t = text_card([f"햇빛을 받은 잎만 {b_('청람색')}", "햇빛을 받은 잎에서는 녹말이 만들어져요"], size=26, w=6.0).move_to([3.5, 0.3, 0])
        self.say(f"햇빛을 받은 잎에서 {o('녹말')}이 만들어져요",
                 "아이오딘-아이오딘화 칼륨 용액은 녹말과 반응하면 청람색으로 변해요. "
                 "햇빛을 받은 잎만 청람색으로 변했으므로, 햇빛을 받은 잎에서는 녹말이 만들어져요.")
        self.play(FadeIn(t), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        row = K.steps_row(["빛", "이산화 탄소", "물"], w=2.6, h=1.2, size=30, buff=0.5)
        row.arrows.set_opacity(0)
        row.move_to([-2.4, 0.9, 0])
        res = Q.chip_card("양분", col=ORANGE, size=40, w=2.6, h=1.2).move_to([3.8, 0.9, 0])
        ar = K.arrow_right(1.85, 2.4, 0.9, ORANGE, 8)
        t2 = text_card(["잎에서 만든 양분은 녹말로 저장되었다가", "줄기를 통해 식물 전체로 이동해요"], size=28, w=9.0).move_to([0, -1.3, 0])
        self.say("빛, 이산화 탄소, 물로 양분을",
                 "식물은 빛을 이용해 이산화 탄소와 물로 양분을 만들어요. "
                 "잎에서 만들어진 양분은 녹말로 저장되었다가 다른 형태로 바뀌어 줄기를 통해 식물 전체로 이동해요.")
        self.play(FadeIn(row), run_time=0.6)
        self.play(FadeIn(ar), FadeIn(res), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("광합성")

    # ── 7. 기공 ──
    def w_stoma(self):
        self.word_intro(7, "기공", ["잎의 표면에 있는 작은 구멍"],
                        "일곱 번째 낱말은 기공이에요. 기공.",
                        "잎의 표면에는 작은 구멍인 기공이 있어요.",
                        sub_mean=f"잎 표면의 {o('작은 구멍')}")
        cv = K.cell_view("leaf", 1.7).move_to([-3.2, 0.1, 0])
        gp = K.guard_pair(1.0).move_to([2.4, 0.4, 0])
        p = K.pointer(gp.hole.get_center(), (4.6, -1.2), "기공", ORANGE, 32)
        lt = T("사철나무잎 뒷면", 26, INK).next_to(cv, DOWN, buff=0.15)
        self.say(f"두 세포 사이의 작은 구멍, {o('기공')}",
                 "사철나무잎 뒷면의 표피세포를 관찰하면 강낭콩 모양의 세포 두 개가 마주 보고 있어요. "
                 "두 세포 사이에 있는 아주 작은 구멍이 기공이에요. 기공은 대부분 잎의 뒷면에 있어요.")
        self.play(FadeIn(cv), FadeIn(lt), run_time=0.5)
        self.play(FadeIn(gp), run_time=0.5)
        self.play(FadeIn(p), run_time=0.5)
        self.settle()
        self.repeat("기공")

    # ── 8. 증산 작용 ──
    def w_transp(self):
        self.word_intro(8, "증산 작용", ["식물의 잎에 도달한 물의 일부가", "수증기가 되어 식물 밖으로 빠져나가는 것"],
                        "여덟 번째 낱말은 증산 작용이에요. 증산 작용.",
                        "식물의 잎에 도달한 물의 일부가 수증기가 되어 식물 밖으로 빠져나가는 것을 증산 작용이라고 해요.",
                        sub_mean=f"{b_('수증기')}가 되어 빠져나가요")
        b1 = K.balsam("all", True, 6, 2.8).move_to([-4.3, -0.1, 0])
        b2 = K.balsam("none", True, 0, 2.8).move_to([-1.3, -0.1, 0])
        l1 = T("잎이 있는 봉선화", 24, INK).next_to(b1, DOWN, buff=0.15)
        l2 = T("잎을 모두 뗀 봉선화", 24, INK).next_to(b2, DOWN, buff=0.15)
        t = text_card(["잎이 있는 봉선화의 비닐봉지 안에", f"{b_('물방울')}이 많이 맺혀요"], size=28, w=6.0).move_to([3.5, 0.9, 0])
        self.say(f"비닐봉지 안에 {b_('물방울')}",
                 "잎이 있는 봉선화와 잎을 모두 뗀 봉선화에 비닐봉지를 씌워 두면, 잎이 있는 봉선화의 비닐봉지 안에 물방울이 많이 맺혀요. "
                 "물이 잎을 통해 빠져나갔기 때문이에요.")
        self.play(FadeIn(b1), FadeIn(b2), FadeIn(l1), FadeIn(l2), run_time=0.6)
        self.play(FadeIn(t), run_time=0.5)
        self.settle()
        t2 = text_card(["증산 작용은 뿌리에서 흡수된 물이", "잎까지 도달하게 하고,", "식물의 온도를 조절해요"], size=28, w=6.0).move_to([3.5, -1.2, 0])
        self.say("증산 작용이 하는 일",
                 "잎에 도달한 물의 일부는 증산 작용으로 잎의 기공을 통해 식물 밖으로 빠져나가요. "
                 "증산 작용은 뿌리에서 흡수된 물이 잎까지 도달하게 하고, 식물의 온도를 조절하는 역할을 해요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("증산 작용")

    # ── 9. 꽃가루받이 ──
    def w_pollin(self):
        self.word_intro(9, "꽃가루받이", ["수술에 있는 꽃가루가", "곤충, 새, 바람, 물 등의 도움으로", "암술에 옮겨 붙는 과정"],
                        "아홉 번째 낱말은 꽃가루받이예요. 꽃가루받이.",
                        "수술에 있는 꽃가루가 곤충, 새, 바람, 물 등의 도움으로 암술에 옮겨 붙는 과정을 꽃가루받이라고 해요.",
                        sub_mean=f"꽃가루가 {o('암술')}에 옮겨 붙어요", mean_size=36, mean_y=-1.3)
        fp = K.flower_parts(3.4).move_to([-3.6, -0.1, 0])
        ps = [K.pointer(fp.pt("pistil"), (-0.8, 1.6), "암술", GREEN, 28),
              K.pointer(fp.pt("stamen"), (-0.8, 0.7), "수술", ORANGE, 28),
              K.pointer(fp.pt("petal"), (-6.3, 1.4), "꽃잎", RED, 28),
              K.pointer(fp.pt("sepal"), (-0.8, -1.2), "꽃받침", GREEN, 28)]
        t = text_card(["꽃은 암술, 수술, 꽃잎, 꽃받침으로", "이루어져 있어요"], size=26, w=5.4).move_to([3.7, 1.2, 0])
        self.say("꽃의 구조",
                 "꽃은 암술, 수술, 꽃잎, 꽃받침으로 이루어져 있고, 종류에 따라 일부가 없는 것도 있어요.")
        self.play(FadeIn(fp), run_time=0.5)
        self.play(*[FadeIn(p) for p in ps], FadeIn(t), run_time=0.8)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = photo_or("w6u13/bee_flower", 5.8, K.small_flower(5, "#F5C518", 1.0)).move_to([-3.4, 0.4, 0])
        c1 = F.caption(ph, "꽃가루를 묻힌 꿀벌", size=28)
        helpers = VGroup(*[Q.chip_card(x, col=GREEN, size=30, w=1.6, h=0.8) for x in ("곤충", "새", "바람", "물")]).arrange(RIGHT, buff=0.2)
        helpers.move_to([3.4, 1.2, 0])
        t2 = text_card(["꽃가루받이가 이루어지면", f"{o('씨')}가 만들어져요"], size=30, w=5.8).move_to([3.4, -0.6, 0])
        self.say(f"곤충, 새, 바람, 물이 {g('도와요')}",
                 "꽃가루는 곤충, 새, 바람, 물 등의 도움으로 암술에 옮겨 붙어요. 꽃가루받이가 이루어지면 씨가 만들어져요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(helpers, lag_ratio=0.2), run_time=0.6)
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("꽃가루받이")

    # ── 10. 열매 ──
    def w_fruit(self):
        self.word_intro(10, "열매", ["씨가 자라면서 씨를 둘러싼 부분이", "함께 자라서 된 것"],
                        "열 번째 낱말은 열매예요. 열매.",
                        "꽃은 씨를 만들고, 씨가 자라면서 씨를 둘러싼 부분이 함께 자라 열매가 돼요.",
                        sub_mean=f"씨를 둘러싼 부분이 {o('함께')} 자라요")
        s1 = K.peach_flower(0.8)
        s2 = K.pistil_seed(1.4, 0.0)
        s3 = K.pistil_seed(1.4, 0.6)
        s4 = K.peach(0.75, cut=True)
        cards = VGroup(*[Q.icard(p, n, w=2.9, h=2.6, size=24) for p, n in
                         ((s1, "복숭아꽃"), (s2, "꽃가루받이 뒤 암술"), (s3, "씨와 둘레가 자라요"), (s4, "복숭아 열매"))])
        cards.arrange(RIGHT, buff=0.45).move_to([0, 0.85, 0])
        arrs = VGroup(*[K.arrow_right(cards[i].get_right()[0] + 0.05, cards[i + 1].get_left()[0] - 0.05, 0.5, ORANGE, 6) for i in range(3)])
        self.say("복숭아꽃이 열매가 되기까지",
                 "복숭아꽃에서 꽃가루받이가 이루어지면 암술 속에서 씨가 만들어지고, 씨를 둘러싼 부분도 함께 자라 복숭아 열매가 돼요.")
        for i, c in enumerate(cards):
            self.play(FadeIn(c), *( [FadeIn(arrs[i - 1])] if i else []), run_time=0.5)
        t = text_card([f"열매는 {o('씨를 보호')}하고,", "씨가 익으면 멀리 퍼지게 해요"], size=28, w=7.0).move_to([0, -1.55, 0])
        self.say(f"열매는 {o('씨를 보호')}해요",
                 "열매는 씨를 보호하고, 씨가 익으면 멀리 퍼지게 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.settle()
        self.repeat("열매")

    # 기관의 연결
    def connect(self):
        self.section("식물의 기관은 서로 연결되어 있어요")
        h = K.herb(4.6).move_to([-3.2, -0.2, 0])
        self.play(FadeIn(h), run_time=0.6)
        from manim import VMobject, Dot
        ws = VGroup()
        for path in h.water_paths():
            v = VMobject(stroke_color=K.WATER_C, stroke_width=5)
            v.set_points_as_corners(path)
            ws.add(v)
        t1 = text_card([f"뿌리에서 흡수된 {b_('물')}은", "줄기를 통해 식물 전체로 이동해요"], size=26, w=6.2).move_to([3.3, 1.1, 0])
        self.say(f"{b_('물')}은 뿌리 → 줄기 → 잎",
                 "뿌리에서 흡수된 물은 줄기를 통해 식물 전체로 이동하여 생명활동에 사용되고, 잎에 도달한 물의 일부는 기공을 통해 식물 밖으로 빠져나가요.")
        self.play(FadeIn(ws), FadeIn(t1), run_time=0.9)
        self.settle()
        fs = VGroup()
        for path in h.food_paths():
            v = VMobject(stroke_color=K.FOOD_C, stroke_width=5)
            v.set_points_as_corners(path)
            fs.add(v)
        t2 = text_card([f"잎에서 만든 {o('양분')}은", "줄기를 통해 식물 전체로 이동해요"], size=26, w=6.2).move_to([3.3, -0.9, 0])
        self.say(f"{o('양분')}은 잎 → 줄기 → 식물 전체",
                 "잎에서 광합성으로 만든 양분은 줄기를 통해 식물 전체로 이동하여 사용되고, 남은 양분은 뿌리, 줄기, 열매 등에 저장돼요. "
                 "이처럼 식물의 각 기관은 서로 연결되어 있어요.")
        self.play(FadeIn(fs), FadeIn(t2), run_time=0.9)
        self.settle()
        clear_stage(self)
        self.head = None
