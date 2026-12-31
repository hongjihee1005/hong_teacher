// 화면 스팟 (윈도우 프로그램) — 초등교사 홍지희
// 화면 맨 위에 투명한 창을 띄워 마우스를 따라다니게 한다. 누르기는 모두 아래 프로그램으로 지나간다.
// 화면을 찍거나 저장하거나 보내지 않는다. 키보드·마우스를 엿보는 기능(훅)도 쓰지 않는다.


#define _WIN32_WINNT 0x0A00
#include <windows.h>
#include <windowsx.h>
#include <objidl.h>
#include <commdlg.h>
#include <gdiplus.h>
#include <mmsystem.h>
#include <math.h>
#include <algorithm>
#include <stdlib.h>
#include <stdio.h>
using namespace Gdiplus; using std::max;

struct Set { int on, mode, rad, aC, aD, cC, cD; } S = {1, 0, 130, 45, 75, 0xFFE14D, 0x000000};
static const int PALC[7] = {0xFFE14D, 0xFF8A3D, 0xFF5C7A, 0x5BD66B, 0x35C4F0, 0x9B7BFF, 0xFFFFFF};
static const int PALD[7] = {0x000000, 0x1A2E50, 0x3A2A1E, 0x173A2B, 0x3B1D3F, 0x4A4A4A, 0xFFFFFF};
static const wchar_t *KEY = L"Software\\HongTeacher\\Spot";
static HINSTANCE HI; static HWND ov, pn; static int hold = 0, vx, vy, vw, vh, ow, oh, drag = 0, dpi = 96;
static POINT last = {-99999, -99999}; static Image *logo = 0;
#define RMIN 40
#define RMAX 600

static int reg(const wchar_t *n, int d) { DWORD v, z = 4; return RegGetValueW(HKEY_CURRENT_USER, KEY, n, RRF_RT_REG_DWORD, 0, &v, &z) ? d : (int)v; }
static void put(const wchar_t *n, int v) { DWORD d = v; RegSetKeyValueW(HKEY_CURRENT_USER, KEY, n, REG_DWORD, &d, 4); }
static int lim(int v, int a, int b) { return v < a ? a : v > b ? b : v; }
static void load() {
  S.mode = reg(L"mode", 0) ? 1 : 0; S.rad = lim(reg(L"rad", 130), RMIN, RMAX);
  S.aC = lim(reg(L"aC", 45), 10, 90); S.aD = lim(reg(L"aD", 75), 20, 97);
  S.cC = reg(L"cC", PALC[0]) & 0xFFFFFF; S.cD = reg(L"cD", 0) & 0xFFFFFF;
}
static void save() { put(L"mode", S.mode); put(L"rad", S.rad); put(L"aC", S.aC); put(L"aD", S.aD); put(L"cC", S.cC); put(L"cD", S.cD); }

// 창 그림: 동그라미는 지름만큼, 둘레 어둡게는 모니터 전체의 두 배(가운데가 뚫림)라 어디로 가도 모두 덮인다.
static void place(bool force) {
  if (!S.on) return;
  POINT p; if (hold) p = last; else if (!GetCursorPos(&p)) return;
  if (!force && p.x == last.x && p.y == last.y) return;
  last = p; SetWindowPos(ov, 0, p.x - ow / 2, p.y - oh / 2, 0, 0, SWP_NOSIZE | SWP_NOZORDER | SWP_NOACTIVATE);
}
static void top() {   // 조절 창이 늘 스팟 위에 (조절 창까지 어두워지지 않게)
  if (!S.on) return; const UINT f = SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE; HWND a = HWND_TOPMOST;
  if (!IsIconic(pn) && IsWindowEnabled(pn)) { SetWindowPos(pn, HWND_TOPMOST, 0, 0, 0, 0, f); a = pn; }
  SetWindowPos(ov, a, 0, 0, 0, 0, f);
}
static void paint() {
  if (!S.on) { ShowWindow(ov, SW_HIDE); return; }
  vx = GetSystemMetrics(SM_XVIRTUALSCREEN); vy = GetSystemMetrics(SM_YVIRTUALSCREEN);
  vw = GetSystemMetrics(SM_CXVIRTUALSCREEN); vh = GetSystemMetrics(SM_CYVIRTUALSCREEN);
  int r = S.rad, q = r + 2, w = S.mode ? 2 * max<int>(vw, q) + 4 : 2 * q, h = S.mode ? 2 * max<int>(vh, q) + 4 : 2 * q;
  BITMAPINFO bi = {}; bi.bmiHeader.biSize = sizeof(BITMAPINFOHEADER); bi.bmiHeader.biWidth = w; bi.bmiHeader.biHeight = -h;
  bi.bmiHeader.biPlanes = 1; bi.bmiHeader.biBitCount = 32;
  DWORD *px = 0; HDC sc = GetDC(0), dc = CreateCompatibleDC(sc);
  HBITMAP bm = CreateDIBSection(dc, &bi, DIB_RGB_COLORS, (void **)&px, 0, 0);
  if (!bm) { DeleteDC(dc); ReleaseDC(0, sc); return; }
  HGDIOBJ ob = SelectObject(dc, bm);
  int c = S.mode ? S.cD : S.cC; double A = (S.mode ? S.aD : S.aC) / 100.0;
  int R = c >> 16 & 255, G = c >> 8 & 255, B = c & 255;
  #define PM(a) ((DWORD)((a) * 255 + .5) << 24 | (DWORD)(R * (a) + .5) << 16 | (DWORD)(G * (a) + .5) << 8 | (DWORD)(B * (a) + .5))
  DWORD tab[257]; for (int i = 0; i <= 256; i++) { double a = A * i / 256; tab[i] = PM(a); }
  if (S.mode) { size_t n = (size_t)w * h; for (size_t i = 0; i < n; i++) px[i] = tab[256]; }
  int cx = w / 2, cy = h / 2; double soft = S.mode ? max(3.0, r * .06) : 1.5;   // 가장자리를 부드럽게
  for (int y = -q; y < q; y++) for (int x = -q; x < q; x++) {
    double d = sqrt((x + .5) * (x + .5) + (y + .5) * (y + .5)), t = (r - d) / soft; t = t < 0 ? 0 : t > 1 ? 1 : t;
    px[(size_t)(cy + y) * w + cx + x] = tab[(int)((S.mode ? 1 - t : t) * 256)];
  }
  if (!hold || last.x == -99999) GetCursorPos(&last);
  POINT at = {last.x - w / 2, last.y - h / 2}, z = {0, 0}; SIZE sz = {w, h}; BLENDFUNCTION bf = {AC_SRC_OVER, 0, 255, AC_SRC_ALPHA};
  UpdateLayeredWindow(ov, sc, &at, &sz, dc, &z, 0, &bf, ULW_ALPHA); ow = w; oh = h;
  SelectObject(dc, ob); DeleteObject(bm); DeleteDC(dc); ReleaseDC(0, sc);
  ShowWindow(ov, SW_SHOWNOACTIVATE); top();
}

// ───────── 리모컨 막대 ─────────
// 막대는 작은 그림 단추 한 줄(이름과 키는 마우스를 올리면 뜸), 크기·진하기·색·단추 크기는 펼침 안에. 접으면 램프 하나만 남는다.
enum { NONE, ON, M0, M1, SM, SR, LG, CO, HOLD, FOLD, END, C0, CX = C0 + 7, SA, Z0, Z1, LAST };
static const int BW = 394, BH = 46, DH = 176, FW = 54, SH = 14, SV = 36, X0 = 96, X1 = 306, INK = 0x1B2540, SUB = 0x55607A, LINE = 0xE4E2DA, PICK = 0xE3E9F7, HOV = 0xF1F0EA;
static int fold = 0, open_ = 0, big = 0, hov = 0, hx, hy, moved = 0, lift = 0, track = 0; static Image *lamp = 0;

static Rect box(int id) {   // 막대 안 자리(100% 크기 기준)
  if (fold) return Rect();
  switch (id) {
    case ON: return Rect(22, 4, 46, 38); case M0: return Rect(74, 4, 40, 38); case M1: return Rect(115, 4, 40, 38);
    case SM: return Rect(161, 4, 34, 38); case LG: return Rect(195, 4, 34, 38);
    case CO: return Rect(235, 4, 48, 38); case HOLD: return Rect(284, 4, 34, 38);
    case FOLD: return Rect(324, 4, 32, 38); case END: return Rect(356, 4, 32, 38);
  }
  if (!open_) return Rect();
  if (id >= C0 && id < CX) return Rect(12 + (id - C0) * 40, BH + 84, 40, 40);
  switch (id) { case SR: return Rect(X0 - 14, BH + 6, X1 - X0 + 28, 36); case SA: return Rect(X0 - 14, BH + 44, X1 - X0 + 28, 36);
    case CX: return Rect(300, BH + 86, 82, 36); case Z0: return Rect(94, BH + 134, 48, 34); case Z1: return Rect(144, BH + 134, 48, 34); }
  return Rect();
}
static int hit(int x, int y) { for (int i = ON; i < LAST; i++) if (box(i).Contains(x, y)) return i; return NONE; }
static double sc() { return dpi / 96.0 * (big ? 1.35 : 1); }
static void rr(GraphicsPath &p, RectF r, float k) { p.AddArc(r.X, r.Y, k, k, 180, 90); p.AddArc(r.X + r.Width - k, r.Y, k, k, 270, 90); p.AddArc(r.X + r.Width - k, r.Y + r.Height - k, k, k, 0, 90); p.AddArc(r.X, r.Y + r.Height - k, k, k, 90, 90); p.CloseFigure(); }
static RectF rf(Rect r) { return RectF((float)r.X, (float)r.Y, (float)r.Width, (float)r.Height); }
static Color rgb(int c, int a = 255) { return Color(a, c >> 16 & 255, c >> 8 & 255, c & 255); }
static void txt(Graphics &g, const wchar_t *s, Rect r, float sz, bool b, int c, int al = 0) {
  static FontFamily mg(L"Malgun Gothic"), ng(L"NanumGothic"); FontFamily *f = mg.IsAvailable() ? &mg : ng.IsAvailable() ? &ng : (FontFamily *)FontFamily::GenericSansSerif();
  Font fo(f, sz, b ? FontStyleBold : FontStyleRegular, UnitPixel); SolidBrush br(rgb(c)); StringFormat sf;
  sf.SetAlignment(al == 1 ? StringAlignmentCenter : al == 2 ? StringAlignmentFar : StringAlignmentNear); sf.SetLineAlignment(StringAlignmentCenter); sf.SetFormatFlags(StringFormatFlagsNoWrap);
  g.DrawString(s, -1, &fo, rf(r), &sf, &br);
}
static void back(Graphics &g, int id, bool pick) {   // 고른 것과 마우스를 올린 것만 옅은 바탕
  if (!pick && hov != id) return; GraphicsPath p; rr(p, rf(box(id)), 16); SolidBrush b(rgb(pick ? PICK : HOV)); g.FillPath(&b, &p);
}
static void tip(Graphics &g, float W) {   // 단추 이름과 키: 위에, 위 자리가 없으면 아래에
  static const wchar_t *T[] = {0, L"켜기", L"밝은 동그라미", L"둘레 어둡게", L"작게", 0, L"크게", L"크기, 색, 진하기", L"멈추기", L"접기", L"끝내기"}, *K[] = {0, L"1", L"2", L"2", L"4", 0, L"5", 0, L"3", 0, 0};
  if (hov < ON || hov > END || hov == SR) return; const wchar_t *n = hov == ON && S.on ? L"끄기" : hov == HOLD && hold ? L"움직이기" : T[hov]; wchar_t t[64]; const wchar_t *k = (hov == M0 || hov == M1) && S.mode == hov - M0 ? 0 : K[hov];
  if (k) swprintf(t, 64, L"%ls   Ctrl+Alt+%ls", n, k); else swprintf(t, 64, L"%ls", n);
  float w = 20; for (const wchar_t *c = t; *c; c++) w += *c > 255 ? 13.f : *c == ' ' ? 4.f : 7.6f;
  Rect b = box(hov); float x = b.X + b.Width / 2.f - w / 2; x = x < -8 ? -8 : x + w > W + 8 ? W + 8 - w : x;
  RECT r; GetWindowRect(pn, &r); MONITORINFO mi = {}; mi.cbSize = sizeof mi; GetMonitorInfoW(MonitorFromRect(&r, MONITOR_DEFAULTTONEAREST), &mi);
  float y = r.top < mi.rcMonitor.top - 4 ? BH + 6.f : -32.f; GraphicsPath p; rr(p, RectF(x, y, w, 26), 12); SolidBrush d(rgb(INK)); g.FillPath(&d, &p); txt(g, t, Rect((int)x, (int)y, (int)w, 26), 13, false, 0xFFFFFF, 1);
}
static void ring(Graphics &g, float cx, float cy, float r, int c, float w) { Pen p(rgb(c), w); g.DrawEllipse(&p, cx - r, cy - r, 2 * r, 2 * r); }
static void dot(Graphics &g, float cx, float cy, float r, int c, int a = 255) { SolidBrush b(rgb(c, a)); g.FillEllipse(&b, cx - r, cy - r, 2 * r, 2 * r); }
static void lampAt(Graphics &g, float x, float y, float h) {   // 램프와 지금 색의 빛
  float k = h / 193; int c = S.mode ? 0xFFE9A0 : S.cC;
  if (S.on) { SolidBrush b(rgb(c)); Pen e(rgb(INK, 60), 1); RectF o(x + 82 * k, y + 158 * k, 126 * k, 44 * k); g.FillEllipse(&b, o); g.DrawEllipse(&e, o);
    PointF t[4] = {PointF(x + 55 * k, y + 98 * k), PointF(x + 108 * k, y + 42 * k), PointF(x + 206 * k, y + 176 * k), PointF(x + 84 * k, y + 178 * k)}; SolidBrush l(rgb(c, 90)); g.FillPolygon(&l, t, 4); }
  if (!lamp) return; ColorMatrix cm = {{{1,0,0,0,0},{0,1,0,0,0},{0,0,1,0,0},{0,0,0,S.on ? 1.f : .4f,0},{0,0,0,0,1}}}; ImageAttributes at; at.SetColorMatrix(&cm);
  g.DrawImage(lamp, RectF(x, y, 116 * k, h), 0, 0, (float)lamp->GetWidth(), (float)lamp->GetHeight(), UnitPixel, &at);
}
static void track_(Graphics &g, int x0, int x1, int y, double t) {
  int x = x0 + (int)((x1 - x0) * t); Pen p0(rgb(0xD5D3CB), 6), p1(rgb(0x2F55A4), 6); p0.SetLineCap(LineCapRound, LineCapRound, DashCapRound); p1.SetLineCap(LineCapRound, LineCapRound, DashCapRound);
  g.DrawLine(&p0, x0, y, x1, y); g.DrawLine(&p1, x0, y, x, y); dot(g, (float)x, (float)y, 11, 0xFFFFFF); ring(g, (float)x, (float)y, 10, 0x2F55A4, 3);
}
static void draw(Graphics &g) {
  g.SetSmoothingMode(SmoothingModeAntiAlias); g.SetTextRenderingHint(TextRenderingHintAntiAlias); g.SetInterpolationMode(InterpolationModeHighQualityBicubic); g.SetPixelOffsetMode(PixelOffsetModeHighQuality);
  g.Clear(Color(0, 0, 0, 0)); g.ScaleTransform((float)sc(), (float)sc()); g.TranslateTransform((float)SH, (float)SV);
  float W = fold ? FW : BW, H = fold ? BH : BH + (open_ ? DH : 0);
  for (int i = 10; i > 0; i--) { GraphicsPath p; rr(p, RectF(-i, 2.f - i, W + 2 * i, H + 2 * i), 28 + 2 * i); SolidBrush b(Color(5, 20, 28, 50)); g.FillPath(&b, &p); }
  { GraphicsPath p; rr(p, RectF(0, 0, W, H), 28); SolidBrush b(rgb(0xFFFEFB)); g.FillPath(&b, &p); Pen e(rgb(0xC9C7BE), 1); g.DrawPath(&e, &p); }
  if (fold) { lampAt(g, 12, 6, 34); return; }
  for (int i = 0; i < 6; i++) dot(g, 10.f + i % 2 * 6, 17.f + i / 2 * 6, 1.4f, 0xA9A79E);   // 끄는 자리
  Pen ln(rgb(LINE), 1); static const int X[4] = {71, 158, 232, 321}; for (int i = 0; i < 4; i++) g.DrawLine(&ln, X[i], 11, X[i], 35);
  back(g, ON, false); lampAt(g, 28, 7, 32);
  for (int m = 0; m < 2; m++) {
    int id = M0 + m; Rect r = box(id); bool k = S.mode == m; back(g, id, k); float cx = r.X + 20.f, cy = 23; RectF s(cx - 15, 12, 30, 22); GraphicsPath f; rr(f, s, 6);
    SolidBrush pap(rgb(0xFFFFFF)); g.FillPath(&pap, &f); Pen t(rgb(0xA8AFBF), 1.4f); for (int i = 0; i < 3; i++) g.DrawLine(&t, s.X + 4, s.Y + 6 + i * 5, s.X + (i == 2 ? 18 : 26), s.Y + 6 + i * 5);
    if (!m) dot(g, cx, cy, 8, S.cC, 90 + S.aC * 3 / 2); else { GraphicsPath q(FillModeAlternate); q.AddPath(&f, FALSE); q.AddEllipse(cx - 7, cy - 7, 14.f, 14.f); SolidBrush c(rgb(S.cD, S.aD * 255 / 100)); g.FillPath(&c, &q); }
    Pen e(rgb(k ? INK : 0xB4B8C4), 1.2f); g.DrawPath(&e, &f);
  }
  back(g, SM, false); back(g, LG, false); Pen a(rgb(INK), 2); a.SetLineCap(LineCapRound, LineCapRound, DashCapRound);
  for (int i = 0; i < 2; i++) { float cx = i ? 212.f : 178.f, q = i ? 11.f : 8.f; ring(g, cx, 23, q, INK, 1.8f); g.DrawLine(&a, cx - 3.5f, 23.f, cx + 3.5f, 23.f); if (i) g.DrawLine(&a, cx, 19.5f, cx, 26.5f); }
  { back(g, CO, open_); int c = S.mode ? S.cD : S.cC; dot(g, 252, 23, 9.5f, c); ring(g, 252, 23, 9.5f, 0x8D93A3, 1); float u = open_ ? -2.5f : 2.5f; PointF v[3] = {PointF(267, 23 - u), PointF(271.5f, 23 + u), PointF(276, 23 - u)}; g.DrawLines(&a, v, 3); }
  { back(g, HOLD, hold); SolidBrush b(rgb(S.on ? INK : 0xA9A79E)); if (hold) { PointF v[3] = {PointF(296, 15), PointF(309, 23), PointF(296, 31)}; g.FillPolygon(&b, v, 3); } else { g.FillRectangle(&b, 295, 15, 4, 16); g.FillRectangle(&b, 303, 15, 4, 16); } }
  back(g, FOLD, false); back(g, END, false); g.DrawLine(&a, 334, 28, 346, 28); g.DrawLine(&a, 367, 18, 377, 28); g.DrawLine(&a, 377, 18, 367, 28);
  if (open_) {
    g.DrawLine(&ln, 14, BH, BW - 14, BH); wchar_t t[24]; int cur = S.mode ? S.cD : S.cC, any = 0, v = S.mode ? S.aD : S.aC, lo = S.mode ? 20 : 10, hi = S.mode ? 97 : 90;
    txt(g, L"크기", Rect(16, BH + 12, 70, 24), 13, true, INK); track_(g, X0, X1, BH + 24, (S.rad - RMIN) / (double)(RMAX - RMIN)); swprintf(t, 24, L"%d", S.rad * 2); txt(g, t, Rect(322, BH + 12, 56, 24), 13, false, SUB, 2);
    txt(g, L"진하기", Rect(16, BH + 50, 70, 24), 13, true, INK); track_(g, X0, X1, BH + 62, (v - lo) / (double)(hi - lo)); swprintf(t, 24, L"%d%%", v); txt(g, t, Rect(322, BH + 50, 56, 24), 13, false, SUB, 2);
    for (int i = 0; i < 7; i++) { Rect r = box(C0 + i); float cx = r.X + 20.f, cy = r.Y + 20.f; int c = S.mode ? PALD[i] : PALC[i]; dot(g, cx, cy, 13, c); ring(g, cx, cy, 13, 0x8D93A3, 1); if (c == cur) { any = 1; ring(g, cx, cy, 17, 0x2F55A4, 2.6f); } else if (hov == C0 + i) ring(g, cx, cy, 17, 0xC3C8D6, 2); }
    { back(g, CX, !any); Rect r = box(CX); if (!any) { dot(g, r.X + 14.f, r.Y + 18.f, 7, cur); ring(g, r.X + 14.f, r.Y + 18.f, 7, 0x8D93A3, 1); r.X += 14; r.Width -= 14; } txt(g, L"다른 색", r, 13, !any, INK, 1); }
    g.DrawLine(&ln, 14, BH + 129, BW - 14, BH + 129);
    txt(g, L"단추 크기", Rect(16, BH + 139, 76, 24), 13, true, INK); back(g, Z0, !big); back(g, Z1, big); txt(g, L"보통", box(Z0), 13, !big, INK, 1); txt(g, L"크게", box(Z1), 13, big, INK, 1);
    if (logo) g.DrawImage(logo, RectF(262, BH + 142.f, 18, 18)); txt(g, L"초등교사 홍지희", Rect(270, BH + 139, 110, 24), 12, false, SUB, 2);
  }
  tip(g, W);
}
static void re() {   // 모서리가 둥글고 그림자가 있는 창으로 그림
  double k = sc(); int w = (int)((2 * SH + (fold ? FW : BW)) * k + .5), h = (int)((2 * SV + (fold ? BH : BH + (open_ ? DH : 0))) * k + .5);
  BITMAPINFO bi = {}; bi.bmiHeader.biSize = sizeof(BITMAPINFOHEADER); bi.bmiHeader.biWidth = w; bi.bmiHeader.biHeight = -h; bi.bmiHeader.biPlanes = 1; bi.bmiHeader.biBitCount = 32;
  BYTE *px = 0; HDC s = GetDC(0), dc = CreateCompatibleDC(s); HBITMAP bm = CreateDIBSection(dc, &bi, DIB_RGB_COLORS, (void **)&px, 0, 0);
  if (bm) { HGDIOBJ o = SelectObject(dc, bm); { Bitmap b(w, h, w * 4, PixelFormat32bppPARGB, px); Graphics g(&b); draw(g); }
    SIZE sz = {w, h}; POINT z = {0, 0}; BLENDFUNCTION bf = {AC_SRC_OVER, 0, 255, AC_SRC_ALPHA}; UpdateLayeredWindow(pn, s, 0, &sz, dc, &z, 0, &bf, ULW_ALPHA); SelectObject(dc, o); DeleteObject(bm); }
  DeleteDC(dc); ReleaseDC(0, s);
}
static void keep() {   // 화면 밖으로 나가지 않게
  RECT r; GetWindowRect(pn, &r); MONITORINFO mi = {}; mi.cbSize = sizeof mi; GetMonitorInfoW(MonitorFromRect(&r, MONITOR_DEFAULTTONEAREST), &mi); int m = (int)(SH * sc()) - 4, n = (int)(SV * sc()) - 4, w = r.right - r.left, h = r.bottom - r.top;
  int x = max<int>(mi.rcWork.left - m, std::min<int>(r.left, mi.rcWork.right - w + m)), y = max<int>(mi.rcWork.top - n, std::min<int>(r.top, mi.rcWork.bottom - h + n));
  SetWindowPos(pn, 0, x, y, 0, 0, SWP_NOSIZE | SWP_NOZORDER | SWP_NOACTIVATE);
}
static void spotTo(int x, int y) { SetWindowPos(pn, 0, x, y, 0, 0, SWP_NOSIZE | SWP_NOZORDER | SWP_NOACTIVATE); }
static void savePos() { RECT r; GetWindowRect(pn, &r); put(L"x2", r.left); put(L"y2", r.top + lift); put(L"big2", big); put(L"fold", fold); }
static void drawer(int v) {   // 펼침: 아래 자리가 모자라면 위로 올렸다가 닫으면 제자리로
  if (open_ == v) return; RECT a, b; open_ = v; if (v) { GetWindowRect(pn, &a); re(); keep(); GetWindowRect(pn, &b); lift = a.top - b.top; } else { GetWindowRect(pn, &a); re(); spotTo(a.left, a.top + lift); lift = 0; }
}
static void folding(int v) { drawer(0); fold = v; hov = 0; re(); keep(); savePos(); }
static void setSl(int id, int x) {
  double t = (x - X0) / (double)(X1 - X0); t = t < 0 ? 0 : t > 1 ? 1 : t;
  if (id == SR) S.rad = RMIN + (int)((RMAX - RMIN) * t + .5); else if (S.mode) S.aD = 20 + (int)(77 * t + .5); else S.aC = 10 + (int)(80 * t + .5);
}
static void act(int k) {   // 1 켜고 끄기 · 2 모습 · 3 멈추기 · 4 작게 · 5 크게
  if (k == 1) { S.on = !S.on; hold = 0; } if (k == 2) { S.mode = !S.mode; S.on = 1; } if (k == 3) { hold = S.on ? !hold : 0; }
  if (k == 4 || k == 5) S.rad = lim(S.rad + (k == 5 ? 20 : -20), RMIN, RMAX);
  if (k == 3) place(true); else paint(); save(); re();
}
static void press(int i) {
  if (i == ON) act(1); else if (i == HOLD) act(3); else if (i == SM) act(4); else if (i == LG) act(5);
  else if (i == CO) drawer(!open_); else if (i == FOLD) folding(1); else if (i == END) DestroyWindow(pn);
  else if (i == M0 || i == M1) { S.mode = i - M0; S.on = 1; paint(); save(); re(); }
  else if (i == Z0 || i == Z1) { drawer(0); big = i == Z1; re(); keep(); savePos(); drawer(1); }
  else if (i >= C0 && i < CX) { (S.mode ? S.cD : S.cC) = S.mode ? PALD[i - C0] : PALC[i - C0]; S.on = 1; paint(); save(); re(); }
  else if (i == CX) { static COLORREF cu[16]; int &c = S.mode ? S.cD : S.cC; CHOOSECOLORW cc = {}; cc.lStructSize = sizeof cc; cc.hwndOwner = pn; cc.lpCustColors = cu; cc.rgbResult = RGB(c >> 16 & 255, c >> 8 & 255, c & 255); cc.Flags = CC_RGBINIT | CC_FULLOPEN;
    ShowWindow(ov, SW_HIDE); if (ChooseColorW(&cc)) { c = GetRValue(cc.rgbResult) << 16 | GetGValue(cc.rgbResult) << 8 | GetBValue(cc.rgbResult); S.on = 1; } paint(); save(); re(); }
}
static LRESULT CALLBACK PP(HWND h, UINT m, WPARAM w, LPARAM l) {
  int x = (int)floor(GET_X_LPARAM(l) / sc()) - SH, y = (int)floor(GET_Y_LPARAM(l) / sc()) - SV;
  switch (m) {
    case WM_LBUTTONDOWN: { int i = hit(x, y); SetCapture(h);
      if (i == SR || i == SA) { drag = i; setSl(i, x); S.on = 1; paint(); re(); }
      else if (i) drag = -i;                                   // 단추: 뗄 때 그 단추 위면 눌림
      else { drag = 999; moved = 0; hx = GET_X_LPARAM(l); hy = GET_Y_LPARAM(l); }   // 빈 곳: 끌어 옮기기
      return 0; }
    case WM_MOUSEMOVE:
      if (drag == SR || drag == SA) { setSl(drag, x); re(); MSG q; if (!PeekMessageW(&q, h, WM_MOUSEMOVE, WM_MOUSEMOVE, PM_NOREMOVE)) paint(); }
      else if (drag == 999) { int dx = GET_X_LPARAM(l) - hx, dy = GET_Y_LPARAM(l) - hy; if (moved || abs(dx) > 5 || abs(dy) > 5) { moved = 1; lift = 0; RECT r; GetWindowRect(h, &r); spotTo(r.left + dx, r.top + dy); } }
      else { int i = hit(x, y); if (i != hov) { hov = i; re(); } if (!track) { TRACKMOUSEEVENT t = {sizeof t, TME_LEAVE, h, 0}; TrackMouseEvent(&t); track = 1; } }
      return 0;
    case WM_MOUSELEAVE: track = 0; if (hov) { hov = 0; re(); } return 0;
    case WM_LBUTTONUP: { int d = drag; drag = 0; ReleaseCapture(); if (d == SR || d == SA) { paint(); save(); re(); } else if (d == 999) { if (!moved && fold) folding(0); else { keep(); savePos(); } } else if (d < 0 && hit(x, y) == -d) press(-d); return 0; }
    case WM_CAPTURECHANGED: drag = 0; return 0;
    case WM_SETCURSOR: { POINT p; GetCursorPos(&p); ScreenToClient(h, &p); int i = hit((int)floor(p.x / sc()) - SH, (int)floor(p.y / sc()) - SV); SetCursor(LoadCursor(0, i || fold ? IDC_HAND : IDC_SIZEALL)); return 1; }
    case WM_MOUSEWHEEL: act(GET_WHEEL_DELTA_WPARAM(w) > 0 ? 5 : 4); return 0;
    case WM_HOTKEY: if (IsWindowEnabled(h)) act((int)w); return 0;
    case WM_TIMER: if (IsWindowEnabled(h)) place(false); return 0;
    case WM_KEYDOWN: if (w >= '1' && w <= '5') act(w - '0'); else if (w == VK_ESCAPE) drawer(0); return 0;
    case WM_DPICHANGED: { double o = sc(); dpi = HIWORD(w); if (drag == 999) { hx = (int)(hx * sc() / o); hy = (int)(hy * sc() / o); } re(); return 0; }
    case WM_DISPLAYCHANGE: hold = 0; paint(); re(); keep(); return 0;      // 모니터를 꽂거나 뺐을 때
    case WM_APP + 1: ShowWindow(h, SW_RESTORE); if (fold) folding(0); SetForegroundWindow(h); return 0;
    case WM_SIZE: if (w != SIZE_MINIMIZED) re(); top(); return 0;
    case WM_DESTROY: save(); savePos(); PostQuitMessage(0); return 0;
  }
  return DefWindowProcW(h, m, w, l);
}
static LRESULT CALLBACK OP(HWND h, UINT m, WPARAM w, LPARAM l) {
  if (m == WM_GETMINMAXINFO) { MINMAXINFO *i = (MINMAXINFO *)l; i->ptMaxTrackSize.x = i->ptMaxTrackSize.y = 32000; return 0; }   // 화면보다 큰 창 허락
  return m == WM_NCHITTEST ? HTTRANSPARENT : DefWindowProcW(h, m, w, l); }

static Image *pic(HINSTANCE hi, int id) {
  HRSRC rs = FindResourceW(hi, MAKEINTRESOURCEW(id), RT_RCDATA); if (!rs) return 0; DWORD n = SizeofResource(hi, rs); HGLOBAL mem = GlobalAlloc(GMEM_MOVEABLE, n);
  memcpy(GlobalLock(mem), LockResource(LoadResource(hi, rs)), n); GlobalUnlock(mem); IStream *st; return CreateStreamOnHGlobal(mem, TRUE, &st) ? 0 : Image::FromStream(st);
}

int WINAPI wWinMain(HINSTANCE hi, HINSTANCE, LPWSTR, int) {
  HI = hi; CreateMutexW(0, 0, L"HongTeacherSpot");
  if (GetLastError() == ERROR_ALREADY_EXISTS) { HWND w = FindWindowW(L"HongSpotPanel", 0); if (w) { AllowSetForegroundWindow(ASFW_ANY); PostMessageW(w, WM_APP + 1, 0, 0); } return 0; }
  ULONG_PTR tk; GdiplusStartupInput gi; GdiplusStartup(&tk, &gi, 0); load();
  logo = pic(hi, 2); lamp = pic(hi, 3);
  WNDCLASSEXW c = {}; c.cbSize = sizeof c; c.hInstance = hi; c.lpfnWndProc = PP; c.lpszClassName = L"HongSpotPanel"; c.hIcon = LoadIconW(hi, MAKEINTRESOURCEW(1));
  c.hIconSm = (HICON)LoadImageW(hi, MAKEINTRESOURCEW(1), IMAGE_ICON, 16, 16, 0); RegisterClassExW(&c);
  c.lpfnWndProc = OP; c.lpszClassName = L"HongSpotOverlay"; RegisterClassExW(&c);
  pn = CreateWindowExW(WS_EX_LAYERED | WS_EX_TOPMOST | WS_EX_APPWINDOW, L"HongSpotPanel", L"화면 스팟", WS_POPUP | WS_SYSMENU | WS_MINIMIZEBOX, 0, 0, 100, 100, 0, 0, hi, 0);
  RECT wa; SystemParametersInfoW(SPI_GETWORKAREA, 0, &wa, 0); dpi = GetDpiForWindow(pn); if (!dpi) dpi = 96;
  big = reg(L"big2", 0) ? 1 : 0; fold = reg(L"fold", 0) ? 1 : 0;
  double k = sc(); spotTo(reg(L"x2", (int)((wa.left + wa.right - (BW + 2 * SH) * k) / 2)), reg(L"y2", (int)(wa.bottom - (BH + SV + SH) * k)));   // 처음에는 아래 가운데
  dpi = GetDpiForWindow(pn); if (!dpi) dpi = 96; re(); keep();
  ov = CreateWindowExW(WS_EX_LAYERED | WS_EX_TRANSPARENT | WS_EX_TOPMOST | WS_EX_TOOLWINDOW | WS_EX_NOACTIVATE, L"HongSpotOverlay", L"", WS_POPUP, 0, 0, 1, 1, 0, 0, hi, 0);
  int bad = 0; for (int i = 1; i <= 5; i++) if (!RegisterHotKey(pn, i, MOD_CONTROL | MOD_ALT | (i < 4 ? MOD_NOREPEAT : 0), '0' + i)) bad = 1;
  ShowWindow(pn, SW_SHOW); SetTimer(pn, 1, 15, 0); paint();
  if (bad) MessageBoxW(pn, L"Ctrl + Alt + 숫자 키 가운데 일부를 다른 프로그램이 쓰고 있어요.\n그 키는 이 창의 단추로 대신해 주세요.", L"화면 스팟", MB_OK | MB_ICONINFORMATION);
  timeBeginPeriod(1); DWORD t0 = GetTickCount(); MSG m;
  for (;;) {
    while (PeekMessageW(&m, 0, 0, 0, PM_REMOVE)) { if (m.message == WM_QUIT) { timeEndPeriod(1); return 0; } TranslateMessage(&m); DispatchMessageW(&m); }
    place(false);
    if (GetTickCount() - t0 > 400) { t0 = GetTickCount(); top(); }   // 슬라이드 쇼처럼 나중에 뜬 맨 위 창보다 위로
    MsgWaitForMultipleObjects(0, 0, FALSE, S.on ? 6 : 40, QS_ALLINPUT);
  }
}
