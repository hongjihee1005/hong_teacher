"""「과학 낱말 사전」 6학년 1학기 4단원 — 지구의 운동
(낱말 10개: 태양 관측 안경, 자전, 자전축, 지구의 자전, 낮, 밤, 공전, 지구의 공전, 별자리, 천체 투영관)

바탕: grade6/science/sem1/u4-1 ~ u4-6.html (원본 grade6/science/_build_tb/src/u4-*.html)
  태양 관측 안경·하루 동안 태양과 별의 위치(u4-1 '태양 빛은 매우 강하므로 맨눈으로 절대 보지 않고, 반드시 태양 관측 안경을 착용해요',
  6월 10일 운동장 태양 붙임딱지, '하루 동안 태양과 별은 모두 동쪽에서 서쪽으로 위치가 달라져요'),
  자전·자전축·지구의 자전(u4-2 팽이, '천체가 스스로 고정된 축을 중심으로 회전하는 것', '지구의 북극과 남극을 이은 가상의 직선'),
  낮·밤(u4-3 낱말 잇기 '태양이 뜰 때부터 질 때까지의 동안' / '태양이 진 뒤부터 다음 날 다시 뜨기 전까지의 동안', 지구본 모형실험),
  공전·지구의 공전(u4-4 회전목마, '한 천체가 다른 천체의 둘레를 주기적으로 도는 일'),
  별자리·천체 투영관(u4-5 백조자리, 계절별 오후 9시 남쪽 하늘, 돔 모양 천체 투영관), 지구의 운동 정리(u4-6).
실제 그림: photos/w6u14/ (WANT.md)
미리보기: MEDIA=media_p/w6u14 ./render.sh w6u14 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w6u14
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, PI, Create, FadeIn, FadeOut, Indicate, VGroup, Rotate, ValueTracker,
                   Rectangle, RoundedRectangle, Line, Dot, Circle, Ellipse, VMobject, DashedLine, always_redraw, linear,
                   interpolate_color, ManimColor)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, T, M, g, o
from scikit import RED, clear_stage
import kit_s6u14 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


WORDS = ["태양 관측 안경", "자전", "자전축", "지구의 자전", "낮", "밤", "공전", "지구의 공전", "별자리", "천체 투영관"]
SUNT = [8.5, 10.5, 12.5, 14.5, 16.5]
CYG = {'a': (20.6905, 45.28, 1.4), 'g': (20.3705, 40.257, 1.1), 'b': (19.512, 27.96, 1), 'd': (19.7496, 45.131, 1),
       'e': (20.7702, 33.97, 1.1), 'h': (19.9384, 35.083, .8), 'z': (21.2156, 30.227, .9), 'i': (19.4953, 51.73, .8),
       'k': (19.2849, 53.368, .8)}


def path_through(pts, col, sw=4):
    from manim import DashedVMobject
    m = VMobject(stroke_color=col, stroke_width=sw)
    m.set_points_smoothly([np.array(p) for p in pts])
    return DashedVMobject(m, num_dashes=40)


def nrm(a):
    return (a + 180) % 360 - 180


def sky_screen(phi_deg, w=4.2, h=2.8, title="우리나라의 하늘"):
    """우리나라(관측자)가 보는 남쪽 하늘. phi = 지구에서 관측자의 각(태양은 180° 쪽)"""
    d = nrm(180 - phi_deg)
    lit = abs(d) < 90
    b = max(0.15, math.cos(d * K.RAD)) if lit else 0.0
    sky_c = interpolate_color(ManimColor("#081222"), ManimColor("#A0D2F5"), b)
    gr_c = interpolate_color(ManimColor("#0A0E0A"), ManimColor("#6E965A"), b)
    g_ = VGroup(Rectangle(width=w, height=h, fill_color=sky_c, fill_opacity=1, stroke_color=INK, stroke_width=4))
    if not lit:
        g_.add(K.bg_stars(-w / 2 + 0.2, w / 2 - 0.2, -h / 2 + 1.0, h / 2 - 0.2, n=18, seed=11, op=0.9))
    else:
        x = -d / 90 * (w / 2 - 0.4)
        y = -h / 2 + 0.9 + 1.2 * b
        g_.add(Circle(radius=0.42, fill_color="#FFF6C0", fill_opacity=0.45, stroke_width=0).move_to([x, y, 0]),
               Circle(radius=0.24, fill_color="#FFFBE0", fill_opacity=1, stroke_width=0).move_to([x, y, 0]))
    g_.add(Rectangle(width=w, height=0.7, fill_color=gr_c, fill_opacity=1, stroke_width=0).move_to([0, -h / 2 + 0.35, 0]))
    col = K.NAVY if b > 0.3 else "#CFD8FF"
    for x, n in ((-w / 2 + 0.4, "동"), (0, "남"), (w / 2 - 0.4, "서")):
        g_.add(T(n, 24, col).move_to([x, -h / 2 + 0.34, 0]))
    g_.add(T(title, 24, K.NAVY).move_to([0, h / 2 + 0.28, 0]))
    return g_


def photo_or(name, width, fallback):
    p = os.path.join(os.path.dirname(HERE), "photos", name + ".jpg")
    if os.path.exists(p):
        return F.photo(name, width=width)
    fallback.frame = fallback
    return fallback


class W6U14(WordScene):
    GRADE, SEM = 6, 1
    UNIT = 4
    EP_TITLE = "지구의 운동"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(WORDS,
                   "오늘은 지구의 운동 단원의 낱말 열 개를 배워요. 태양 관측 안경, 자전, 자전축, 지구의 자전, 낮, 밤, "
                   "공전, 지구의 공전, 별자리, 천체 투영관이에요.",
                   per_row=4)
        self.w_glasses()
        self.w_rot()
        self.w_axis()
        self.w_earth_rot()
        self.w_day()
        self.w_night()
        self.w_rev()
        self.w_earth_rev()
        self.w_cst()
        self.w_dome()
        self.motions()
        self.quiz([
            (["천체가 스스로 고정된 축을 중심으로", "회전하는 것"], "ㅈㅈ", "자전",
             "천체가 스스로 고정된 축을 중심으로 회전하는 것을 무엇이라고 할까요?", "정답은 자전이에요."),
            (["지구의 북극과 남극을 이은", "가상의 직선"], "ㅈㅈㅊ", "자전축",
             "지구의 북극과 남극을 이은 가상의 직선을 무엇이라고 할까요?", "정답은 자전축이에요."),
            (["한 천체가 다른 천체의 둘레를", "주기적으로 도는 일"], "ㄱㅈ", "공전",
             "한 천체가 다른 천체의 둘레를 주기적으로 도는 일을 무엇이라고 할까요?", "정답은 공전이에요."),
            (["무리 지어 있는 별을 이어", "인물·동물·물건 등의 이름을 붙인 것"], "ㅂㅈㄹ", "별자리",
             "밤하늘에 무리 지어 있는 별을 이어 이름을 붙인 것을 무엇이라고 할까요?", "정답은 별자리예요."),
        ])
        self.closing(f"지구는 하루에 한 바퀴씩 {o('자전')}하고\n일 년에 한 바퀴씩 태양 주위를 {g('공전')}해요",
                     next_preview="과학 낱말 사전 6학년 2학기 · 계절의 변화")
        self.wait(0.5)

    # ── 1. 태양 관측 안경 ──
    def w_glasses(self):
        self.word_intro(1, "태양 관측 안경", ["태양을 관찰할 때", "눈을 보호하려고 쓰는 안경"],
                        "첫 번째 낱말은 태양 관측 안경이에요. 태양 관측 안경.",
                        "태양 관측 안경은 태양을 관찰할 때 눈을 보호하려고 쓰는 안경이에요.",
                        sub_mean=f"눈을 {o('보호')}해요")
        warn = text_card([f"태양 빛은 매우 강하므로 {r_('맨눈으로 절대 보지 않고')},",
                          f"반드시 {o('태양 관측 안경')}을 착용해요"], size=32, w=11.0).move_to([0, 0.9, 0])
        self.say(f"맨눈으로 보지 말고 {o('태양 관측 안경')}을 써요",
                 "태양 빛은 매우 강하므로 맨눈으로 절대 보지 않고, 반드시 태양 관측 안경을 착용해요.")
        self.play(FadeIn(warn), run_time=0.6)
        self.settle()
        self.play(FadeOut(warn), run_time=0.3)
        sky = K.SkyPanel(night=False, w=12.4, hor=-1.15, top=2.25, ground=0.85)
        date = K.label("6월 10일 · 학교 운동장 · 남쪽 하늘", INK, 22).move_to([-3.6, 1.95, 0])
        self.say("두 시간마다 태양의 위치를 관찰해요",
                 "학교 운동장에서 남쪽 하늘을 바라보고, 오전 8시 30분부터 두 시간마다 태양의 위치를 관찰해요.")
        self.play(FadeIn(sky), FadeIn(date), run_time=0.7)
        pts, stk = [], VGroup()
        for h in SUNT:
            a, z = K.sun_altaz(6, 10, h)
            p = sky.xy(z, a)
            s_ = K.sun_sticker(K.fmt_h(h), r=0.18, size=20)
            s_.shift(p - s_.sun.get_center())
            pts.append(p)
            stk.add(s_)
            self.play(FadeIn(s_, scale=0.6), run_time=0.45)
        self.settle()
        path = path_through(pts, RED)
        self.say(f"하루 동안 태양은 {o('동쪽에서 서쪽으로')} 위치가 달라져요",
                 "하루 동안 태양과 별은 모두 동쪽에서 서쪽으로 위치가 달라져요.")
        self.play(Create(path), run_time=1.2)
        self.bring_to_front(stk)
        self.settle()
        self.repeat("태양 관측 안경")

    # ── 2. 자전 ──
    def w_rot(self):
        self.word_intro(2, "자전", ["천체가 스스로 고정된 축을 중심으로", "회전하는 것"],
                        "두 번째 낱말은 자전이에요. 자전.",
                        "천체가 스스로 고정된 축을 중심으로 회전하는 것을 자전이라고 해요.",
                        sub_mean=f"스스로 {o('축')}을 중심으로 회전해요")
        top = K.spinning_top(1.4).move_to([-3.2, -0.1, 0])
        axis = Line([-3.2, -1.6, 0], [-3.2, 1.6, 0], stroke_color=RED, stroke_width=5)
        t = text_card([f"팽이는 {o('가운데 축')}을 중심으로", "제자리에서 돌아요"], size=30, w=6.2).move_to([3.0, 0.3, 0])
        self.say(f"팽이는 {o('가운데 축')}을 중심으로 돌아요",
                 "팽이는 가운데 축을 중심으로 제자리에서 돌아요. 지구도 이처럼 자전해요.")
        self.play(FadeIn(top), run_time=0.5)
        self.play(Rotate(top[4:], angle=2 * PI, axis=UP, about_point=top[1].get_center()), Create(axis), FadeIn(t), run_time=1.4)
        self.settle()
        self.repeat("자전")

    # ── 3. 자전축 ──
    def w_axis(self):
        self.word_intro(3, "자전축", ["지구의 북극과 남극을 이은", "가상의 직선"],
                        "세 번째 낱말은 자전축이에요. 자전축.",
                        "지구의 북극과 남극을 이은 가상의 직선을 자전축이라고 해요.",
                        sub_mean=f"북극과 남극을 이은 {o('가상의 직선')}")
        e = K.earth_side(1.45, 0.0, korea=True).move_to([-3.2, -0.05, 0])
        lab = K.label("자전축", "#B8860B", 30).move_to([-0.6, 1.4, 0])
        t = text_card([f"지구의 자전축은", f"{o('기울어져')} 있어요"], size=32, w=5.0).move_to([3.6, 0.0, 0])
        self.say(f"노란 선이 {o('자전축')}이에요",
                 "지구본의 노란 선이 자전축이에요. 지구의 자전축은 기울어져 있어요.")
        self.play(FadeIn(e), FadeIn(lab), run_time=0.6)
        self.play(FadeIn(t), run_time=0.5)
        self.settle()
        self.repeat("자전축")

    # ── 4. 지구의 자전 ──
    def w_earth_rot(self):
        self.word_intro(4, "지구의 자전", ["지구가 자전축을 중심으로 하루에 한 바퀴씩", "서쪽에서 동쪽으로 회전하는 것"],
                        "네 번째 낱말은 지구의 자전이에요. 지구의 자전.",
                        "지구가 자전축을 중심으로 하루에 한 바퀴씩 서쪽에서 동쪽으로 회전하는 것을 지구의 자전이라고 해요.",
                        sub_mean=f"{o('하루에 한 바퀴')}씩 {g('서쪽에서 동쪽으로')}")
        rot = ValueTracker(0.0)
        c = np.array([-3.3, -0.1, 0])
        earth = always_redraw(lambda: K.earth_side(1.4, rot.get_value(), korea=True).move_to(c))
        day = text_card([f"{o('하루에 한 바퀴')}", f"{g('서쪽 → 동쪽')}으로 회전"], size=32, w=4.8).move_to([3.4, 0.1, 0])
        self.add(earth)
        self.say(f"지구는 {o('하루에 한 바퀴')}씩 {g('서쪽에서 동쪽으로')} 돌아요",
                 "지구는 자전축을 중심으로 하루에 한 바퀴씩 서쪽에서 동쪽으로 회전해요.")
        self.play(FadeIn(day), rot.animate.set_value(2 * PI), run_time=4.0, rate_func=linear)
        self.settle()
        self.play(FadeOut(day), run_time=0.3)
        phi = ValueTracker(0.6)
        pc = np.array([3.4, -0.1, 0])
        pole = always_redraw(lambda: K.globe_top(1.3, phi=phi.get_value(), sun_dir=PI / 2, show_obs=True).move_to(pc))
        arr = K.curved_arrow(1.6, -0.3, 1.2, GREEN, 6, center=pc)
        cap = T("북극 위에서 내려다본 지구", 24, K.NAVY).move_to(pc + DOWN * 2.0)
        self.add(pole)
        self.say(f"북극 위에서 보면 {o('시계 반대 방향')}으로 돌아요",
                 "북극 위에서 내려다보면 지구는 시계 반대 방향으로 자전해요.")
        self.play(FadeIn(cap), Create(arr), phi.animate.set_value(0.6 + 2 * PI), rot.animate.set_value(4 * PI),
                  run_time=4.0, rate_func=linear)
        self.settle()
        earth.clear_updaters()
        pole.clear_updaters()
        self.repeat("지구의 자전")

    # ── 5. 낮 ──
    def _sun_globe(self, ph0):
        ph = ValueTracker(ph0)
        sun = VGroup(Circle(radius=1.0, fill_color=K.SUN_Y, fill_opacity=0.25, stroke_width=0),
                     Circle(radius=0.75, fill_color=K.SUN_Y, fill_opacity=1, stroke_width=0),
                     T("태양", 28, "#7A4A00")).move_to([-5.7, -0.1, 0])
        gc = np.array([-2.0, -0.1, 0])
        globe = always_redraw(lambda: K.globe_top(1.45, phi=ph.get_value() * K.RAD, sun_dir=PI, obs_label="").move_to(gc))
        kor = always_redraw(lambda: T("우리나라", 22, "#FF4D4D").move_to(
            gc + 2.15 * np.array([math.cos(ph.get_value() * K.RAD), math.sin(ph.get_value() * K.RAD), 0])))
        scr = always_redraw(lambda: sky_screen(ph.get_value()).move_to([3.6, 0.35, 0]))
        word = always_redraw(lambda: T("낮" if abs(nrm(180 - ph.get_value())) < 90 else "밤", 48,
                                       ORANGE if abs(nrm(180 - ph.get_value())) < 90 else "#5B7FD6").move_to([3.6, -1.6, 0]))
        return ph, sun, VGroup(globe, kor, scr, word)

    def w_day(self):
        self.word_intro(5, "낮", ["태양이 뜰 때부터", "질 때까지의 동안"],
                        "다섯 번째 낱말은 낮이에요. 낮.",
                        "낮은 태양이 뜰 때부터 질 때까지의 동안이에요.",
                        sub_mean=f"태양이 {o('뜰 때부터 질 때까지')}")
        ph, sun, live = self._sun_globe(180.0)
        self.say(f"우리나라가 태양을 향하면 태양 빛을 받아 {o('낮')}",
                 "지구가 자전하면서 태양 빛을 받는 지역은 낮이 돼요. 우리나라가 태양을 향할 때는 태양 빛을 받아 낮이에요.")
        self.play(FadeIn(sun), run_time=0.5)
        self.add(*live)
        self.settle()
        for m in live:
            m.clear_updaters()
        self.repeat("낮")

    # ── 6. 밤 ──
    def w_night(self):
        self.word_intro(6, "밤", ["태양이 진 뒤부터", "다음 날 다시 뜨기 전까지의 동안"],
                        "여섯 번째 낱말은 밤이에요. 밤.",
                        "밤은 태양이 진 뒤부터 다음 날 다시 뜨기 전까지의 동안이에요.",
                        sub_mean=f"태양이 {o('진 뒤부터')} 다시 뜨기 전까지")
        ph, sun, live = self._sun_globe(180.0)
        self.play(FadeIn(sun), run_time=0.4)
        self.add(*live)
        self.say(f"자전하며 태양 반대편으로 가면 빛을 받지 못해 {b_('밤')}",
                 "지구가 서쪽에서 동쪽으로 자전하면서 우리나라가 태양 반대편으로 돌아가면 태양 빛을 받지 못해 밤이 돼요.")
        self.play(ph.animate.set_value(360.0), run_time=4.5, rate_func=linear)
        self.settle()
        self.say(f"낮과 밤은 {g('하루에 한 번씩')} 번갈아 나타나요",
                 "지구는 하루에 한 바퀴씩 자전하므로 낮과 밤은 하루에 한 번씩 번갈아 나타나요.")
        self.play(ph.animate.set_value(540.0), run_time=4.5, rate_func=linear)
        self.settle()
        for m in live:
            m.clear_updaters()
        self.repeat("밤")

    # ── 7. 공전 ──
    def w_rev(self):
        self.word_intro(7, "공전", ["한 천체가 다른 천체의 둘레를", "주기적으로 도는 일"],
                        "일곱 번째 낱말은 공전이에요. 공전.",
                        "한 천체가 다른 천체의 둘레를 주기적으로 도는 일을 공전이라고 해요.",
                        sub_mean=f"다른 천체의 {o('둘레')}를 돌아요")
        car = K.carousel(0.95).move_to([-3.3, -0.2, 0])
        ring = Ellipse(width=3.2, height=0.75, stroke_color=GREEN, stroke_width=5).move_to([-3.3, -1.05, 0])
        t = text_card([f"회전목마의 말은 {o('가운데 기둥')}을", "중심으로 둘레를 돌아요"], size=30, w=6.0).move_to([3.1, 0.3, 0])
        self.say(f"회전목마의 말은 {o('가운데 기둥')}의 둘레를 돌아요",
                 "회전목마의 말은 가운데 세워진 기둥을 중심으로 돌아요. 팽이처럼 제자리에서 도는 것과 달리, 다른 것의 둘레를 돌아요.")
        self.play(FadeIn(car), run_time=0.5)
        self.play(Create(ring), FadeIn(t), run_time=0.8)
        self.settle()
        self.repeat("공전")

    # ── 8. 지구의 공전 ──
    def w_earth_rev(self):
        self.word_intro(8, "지구의 공전", ["지구가 태양을 중심으로 일 년에 한 바퀴씩", "일정한 길을 따라 회전하는 것"],
                        "여덟 번째 낱말은 지구의 공전이에요. 지구의 공전.",
                        "지구가 태양을 중심으로 일 년에 한 바퀴씩 일정한 길을 따라 회전하는 것을 지구의 공전이라고 해요.",
                        sub_mean=f"{o('일 년에 한 바퀴')}씩 태양 둘레를")
        cx, cy, RX, RY = 0.0, -0.05, 4.2, 1.75
        al = ValueTracker(1.5 * PI)
        orbit = Ellipse(width=2 * RX, height=2 * RY, stroke_color="#7FA7BF", stroke_width=3).move_to([cx, cy, 0])
        sun = VGroup(Circle(radius=0.7, fill_color=K.SUN_Y, fill_opacity=0.3, stroke_width=0),
                     Circle(radius=0.5, fill_color=K.SUN_Y, fill_opacity=1, stroke_color=K.SUN_O, stroke_width=3),
                     T("태양", 26, "#7A4A00")).move_to([cx, cy, 0])
        note = T("※ 태양과 지구의 크기, 거리는 실제와 달라요", 20, SOFT).move_to([3.7, -2.1, 0])

        def earth():
            a = al.get_value()
            p = np.array([cx + RX * math.cos(a), cy + RY * math.sin(a), 0])
            out = math.atan2(p[1] - cy, p[0] - cx)
            return K.globe_top(0.36, phi=a * 6, sun_dir=out + PI, land=False).move_to(p)
        e = always_redraw(earth)
        lab = T("서 → 동", 26, GREEN).move_to([cx + RX + 0.85, cy + 0.2, 0])
        self.say(f"지구는 {o('태양')}을 중심으로 일정한 길을 따라 돌아요",
                 "지구는 태양을 중심으로 일정한 길을 따라 일 년에 한 바퀴씩 서쪽에서 동쪽으로 회전해요.")
        self.play(Create(orbit), FadeIn(sun), FadeIn(note), run_time=0.8)
        self.add(e)
        self.play(FadeIn(lab), al.animate.set_value(3.5 * PI), run_time=5.0, rate_func=linear)
        self.settle()
        self.say(f"지구는 {g('자전')}하면서 태양 주위를 {o('공전')}해요",
                 "지구는 하루에 한 바퀴씩 자전하면서 태양 주위를 공전해요.")
        self.play(al.animate.set_value(4.3 * PI), run_time=2.5, rate_func=linear)
        self.settle()
        e.clear_updaters()
        self.repeat("지구의 공전")

    # ── 9. 별자리 ──
    def w_cst(self):
        self.word_intro(9, "별자리", ["밤하늘에 무리 지어 있는 별을 이어", "인물·동물·물건 등의 이름을 붙인 것"],
                        "아홉 번째 낱말은 별자리예요. 별자리.",
                        "옛날 사람들은 밤하늘에 무리 지어 있는 별을 이어 신화 속 인물이나 동물, 물건 등의 이름을 붙였어요. 이것이 별자리예요.",
                        sub_mean=f"별을 이어 {o('이름')}을 붙였어요")
        panel = RoundedRectangle(corner_radius=0.2, width=5.6, height=3.9, fill_color=K.NIGHT, fill_opacity=1,
                                 stroke_color=INK, stroke_width=3).move_to([-3.2, 0.0, 0])
        k = 0.105
        r0, d0 = 20.3, 40

        def P(v):
            return panel.get_center() + np.array([-(v[0] - r0) * 15 * math.cos(d0 * K.RAD) * k, (v[1] - d0) * k - 0.2, 0])
        lines = VGroup(*[Line(P(CYG[u]), P(CYG[v]), stroke_color="#7FA8E8", stroke_width=4)
                         for u, v in (e.split('-') for e in 'a-g g-h h-b g-d d-i i-k g-e e-z'.split())])
        dots = VGroup(*[Dot(P(v), radius=0.05 * v[2] + 0.03, color=K.STAR_W) for v in CYG.values()])
        bg = K.bg_stars(-5.8, -0.6, -1.7, 1.8, n=24, seed=8, op=0.4)
        name = K.label("백조자리", INK, 30).move_to([-3.2, -2.25 + 0.15, 0])
        t = text_card([f"날개를 편 백조 모양 — {o('백조자리')}", "여름철 밤하늘에서 볼 수 있어요"], size=28, w=6.0).move_to([3.2, 0.3, 0])
        self.say(f"별을 이으면 날개를 편 백조 — {o('백조자리')}",
                 "밤하늘의 별을 이어 보았어요. 날개를 펴고 나는 백조 모양이라서 백조자리라고 해요. 여름철 밤하늘에서 볼 수 있어요.")
        self.play(FadeIn(panel), FadeIn(bg), FadeIn(dots), run_time=0.6)
        self.play(Create(lines), FadeIn(name), FadeIn(t), run_time=1.2)
        self.settle()
        clear_stage(self, keep=(self.head,))
        spots = {'spring': (-3.0, 2.3), 'summer': (3.0, 2.3), 'autumn': (-3.0, -0.1), 'winter': (3.0, -0.1)}
        skies = VGroup()
        for s_ in ('spring', 'summer', 'autumn', 'winter'):
            x, top = spots[s_]
            sky = K.season_sky(s_, w=5.8, cx=x, top=top, hor=top - 1.75, ground=0.3, size=17)
            tag = K.label(f"{K.SEASON_KO[s_]} · {K.SEASON_DAY[s_][1]}월 {K.SEASON_DAY[s_][2]}일", K.SEASON_COL[s_], 18)
            tag.move_to([x - 2.9 + tag.width / 2 + 0.1, top - 0.22, 0])
            skies.add(VGroup(sky, tag))
        self.say(f"계절마다 오후 9시 남쪽 하늘의 {o('대표적인 별자리')}가 달라요",
                 "계절마다 오후 9시 무렵 남쪽 하늘에서 잘 보이는 별자리가 달랐어요. 계절별 대표적인 별자리예요.")
        self.play(FadeIn(skies, lag_ratio=0.25), run_time=1.6)
        self.settle()
        self.say(f"지구가 {g('공전')}하기 때문이에요",
                 "지구는 공전하기 때문에 일 년 동안 지구의 위치가 달라지고, 지구의 위치에 따라 계절별로 밤하늘에 보이는 별자리가 달라져요. "
                 "밤이 되는 쪽, 곧 태양 반대쪽에 있는 별자리가 보여요.")
        self.play(*[Indicate(s_[1], color=ORANGE) for s_ in skies], run_time=1.0)
        self.settle()
        self.repeat("별자리")

    # ── 10. 천체 투영관 ──
    def w_dome(self):
        self.word_intro(10, "천체 투영관", ["돔 모양 화면에 밤하늘 영상을 비추어", "낮과 밤, 날씨에 상관없이 볼 수 있는 곳"],
                        "열 번째 낱말은 천체 투영관이에요. 천체 투영관.",
                        "돔 모양으로 만들어진 천체 투영관에서는 낮과 밤, 날씨의 맑고 흐림에 상관없이 밤하늘 영상을 볼 수 있어요.",
                        sub_mean=f"{o('날씨')}에 상관없이 밤하늘을 봐요")
        dome = VGroup(
            RoundedRectangle(corner_radius=0.15, width=5.2, height=3.0, fill_color=K.NIGHT, fill_opacity=1, stroke_color=INK, stroke_width=3),
            K.bg_stars(-2.4, 2.4, -1.2, 1.3, n=26, seed=9, op=1.0))
        ph = photo_or("w6u14/planetarium", 6.0, dome).move_to([-3.1, 0.1, 0])
        cap = F.caption(ph, "천체 투영관", 24)
        t = text_card([f"{o('돔 모양')} 화면에 밤하늘을 비춰요", "비 오는 낮에도 별자리를 볼 수 있어요"], size=28, w=6.0).move_to([3.4, 0.6, 0])
        t2 = text_card(["가고 싶은 곳을 찾아 예약하고", f"{g('보호자와 함께')} 방문해요"], size=26, w=6.0).move_to([3.4, -1.2, 0])
        self.say(f"비 오는 낮에도 {o('천체 투영관')}에서 밤하늘을 봐요",
                 "비가 오는 낮에도 천체 투영관에서는 돔 모양 화면에 비춘 밤하늘 영상으로 별자리를 볼 수 있어요.")
        self.play(FadeIn(ph), FadeIn(cap), FadeIn(t), run_time=0.7)
        self.settle()
        self.say(f"{g('보호자와 함께')} 방문해요",
                 "가고 싶은 천체 투영관이나 천문 과학관을 찾아보고, 예약한 뒤 보호자와 함께 방문해요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("천체 투영관")

    # ── 지구의 운동 정리 ──
    def motions(self):
        self.section("지구의 운동")
        bins = VGroup(K.bin_box("자전 때문에", 6.4, 3.3, "#2F6FD6", 32), K.bin_box("공전 때문에", 5.8, 3.3, GREEN, 32)
                      ).arrange(RIGHT, buff=0.3).move_to([0, 0.15, 0])
        a = VGroup(K.word_card("태양과 별이 하루 동안 동→서로", 5.8, 0.85, size=26),
                   K.word_card("낮과 밤이 하루에 한 번씩", 5.8, 0.85, size=26)).arrange(DOWN, buff=0.25).move_to(bins[0].box.get_center() + DOWN * 0.3)
        b2 = K.word_card("계절에 따라 별자리가 달라져요", 5.3, 0.85, size=26).move_to(bins[1].box.get_center() + DOWN * 0.3)
        self.say("배운 현상을 지구의 운동으로 나누어 봐요",
                 "지금까지 배운 현상은 지구의 어떤 운동 때문일까요?")
        self.play(FadeIn(bins), run_time=0.5)
        self.settle()
        self.say(f"하루 동안의 하늘·낮과 밤은 {b_('자전')}, 계절별 별자리는 {g('공전')}",
                 "하루 동안 태양과 별이 동쪽에서 서쪽으로 위치가 달라지는 것과 낮과 밤은 자전 때문이고, "
                 "계절에 따라 별자리가 달라지는 것은 공전 때문이에요.")
        self.play(FadeIn(a, lag_ratio=0.3), run_time=0.8)
        self.play(FadeIn(b2), run_time=0.5)
        self.settle()
        clear_stage(self)
        self.head = None
