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

// ───────── 조절 창 ─────────
enum { NONE, ON, M0, M1, C0, CX = C0 + 7, SR, SA, HOLD };
static const int PW = 340, PH = 520;

static Rect box(int id) {
  switch (id) {
    case ON: return Rect(20, 18, 300, 48); case M0: return Rect(20, 82, 146, 92); case M1: return Rect(174, 82, 146, 92);
    case CX: return Rect(284, 206, 36, 32);
    case SR: return Rect(20, 268, 300, 34); case SA: return Rect(20, 328, 300, 34); case HOLD: return Rect(20, 374, 300, 30);
  }
  if (id >= C0 && id < CX) return Rect(18 + (id - C0) * 37, 206, 32, 32);
  return Rect();
}
static int hit(int x, int y) { for (int i = ON; i <= HOLD; i++) if (box(i).Contains(x, y)) return i; return NONE; }
static void rr(GraphicsPath &p, Rect r, int k) { p.AddArc(r.X, r.Y, k, k, 180, 90); p.AddArc(r.X + r.Width - k, r.Y, k, k, 270, 90); p.AddArc(r.X + r.Width - k, r.Y + r.Height - k, k, k, 0, 90); p.AddArc(r.X, r.Y + r.Height - k, k, k, 90, 90); p.CloseFigure(); }
static Color rgb(int c, int a = 255) { return Color(a, c >> 16 & 255, c >> 8 & 255, c & 255); }
static void txt(Graphics &g, const wchar_t *s, Rect r, float sz, bool b, int c, int al = 0) {
  static FontFamily mg(L"Malgun Gothic"), ng(L"NanumGothic"); FontFamily *f = mg.IsAvailable() ? &mg : ng.IsAvailable() ? &ng : (FontFamily *)FontFamily::GenericSansSerif();
  Font fo(f, sz, b ? FontStyleBold : FontStyleRegular, UnitPixel); SolidBrush br(rgb(c)); StringFormat sf;
  sf.SetAlignment(al == 1 ? StringAlignmentCenter : al == 2 ? StringAlignmentFar : StringAlignmentNear); sf.SetLineAlignment(StringAlignmentCenter); sf.SetFormatFlags(StringFormatFlagsNoWrap);
  g.DrawString(s, -1, &fo, RectF((float)r.X, (float)r.Y, (float)r.Width, (float)r.Height), &sf, &br);
}
static void slider(Graphics &g, int id, const wchar_t *nm, int v, int a, int b, const wchar_t *u) {
  Rect r = box(id); wchar_t t[32]; swprintf(t, 32, L"%d%ls", id == SR ? v * 2 : v, u);
  txt(g, nm, Rect(18, r.Y - 24, 150, 24), 14, true, 0x141A26); txt(g, t, Rect(200, r.Y - 24, 121, 24), 13, false, 0x4B5465, 2);
  int y = r.Y + r.Height / 2, x = r.X + 10 + (int)((r.Width - 20.0) * (v - a) / (b - a));
  Pen p0(rgb(0xDAD8E4), 5), p1(rgb(0x4A3F8F), 5); p0.SetLineCap(LineCapRound, LineCapRound, DashCapRound); p1.SetLineCap(LineCapRound, LineCapRound, DashCapRound);
  g.DrawLine(&p0, r.X + 10, y, r.X + r.Width - 10, y); g.DrawLine(&p1, r.X + 10, y, x, y);
  SolidBrush w(rgb(0xFFFFFF)); Pen e(rgb(0x4A3F8F), 3); g.FillEllipse(&w, x - 9, y - 9, 18, 18); g.DrawEllipse(&e, x - 9, y - 9, 18, 18);
}
static void draw(Graphics &g) {
  g.SetSmoothingMode(SmoothingModeAntiAlias); g.SetTextRenderingHint(TextRenderingHintAntiAlias); g.SetInterpolationMode(InterpolationModeHighQualityBicubic);
  g.Clear(rgb(0xFFFFFF)); g.ScaleTransform(dpi / 96.f, dpi / 96.f);
  { GraphicsPath p; rr(p, box(ON), 18); SolidBrush b(rgb(S.on ? 0x4A3F8F : 0xECEAF3)); g.FillPath(&b, &p);
    txt(g, S.on ? L"스팟 켜짐" : L"스팟 꺼짐", box(ON), 17, true, S.on ? 0xFFFFFF : 0x141A26, 1); }
  for (int m = 0; m < 2; m++) {   // 두 가지 모습을 작은 그림으로
    Rect r = box(M0 + m); GraphicsPath p; rr(p, r, 16); Rect s(r.X + 10, r.Y + 10, r.Width - 20, 46);
    SolidBrush bg(rgb(0xF4F2FA)); g.FillPath(&bg, &p);
    SolidBrush pap(rgb(0xFFFFFF)); g.FillRectangle(&pap, s); Pen ln(rgb(0xB9B5C9), 3);
    for (int i = 0; i < 3; i++) g.DrawLine(&ln, s.X + 10, s.Y + 11 + i * 12, s.X + s.Width - (i == 2 ? 50 : 10), s.Y + 11 + i * 12);
    int cx = s.X + s.Width / 2, cy = s.Y + 23;
    if (!m) { SolidBrush c(rgb(S.cC, 60 + S.aC)); g.FillEllipse(&c, cx - 19, cy - 19, 38, 38); }
    else { GraphicsPath q(FillModeAlternate); q.AddRectangle(s); q.AddEllipse(cx - 19, cy - 19, 38, 38); SolidBrush c(rgb(S.cD, S.aD * 255 / 100)); g.FillPath(&c, &q); }
    Pen e(rgb(S.mode == m ? 0x4A3F8F : 0xDAD8E4), S.mode == m ? 3.f : 1.f); g.DrawPath(&e, &p);
    txt(g, m ? L"둘레 어둡게" : L"밝은 동그라미", Rect(r.X, r.Y + 60, r.Width, 26), 14, S.mode == m, 0x141A26, 1);
  }
  txt(g, S.mode ? L"둘레 색" : L"동그라미 색", Rect(18, 182, 200, 22), 14, true, 0x141A26);
  int cur = S.mode ? S.cD : S.cC, any = 0;
  for (int i = 0; i < 7; i++) {
    int c = S.mode ? PALD[i] : PALC[i]; Rect r = box(C0 + i); SolidBrush b(rgb(c)); g.FillEllipse(&b, r.X + 4, r.Y + 4, 24, 24);
    Pen e(rgb(0xC9C6D6), 1); g.DrawEllipse(&e, r.X + 4, r.Y + 4, 24, 24); if (c == cur) { any = 1; Pen k(rgb(0x4A3F8F), 2.5f); g.DrawEllipse(&k, r.X + 1, r.Y + 1, 30, 30); }
  }
  { Rect r = box(CX); if (!any) { SolidBrush b(rgb(cur)); g.FillEllipse(&b, r.X + 6, r.Y + 4, 24, 24); Pen k(rgb(0x4A3F8F), 2.5f); g.DrawEllipse(&k, r.X + 3, r.Y + 1, 30, 30); }
    else txt(g, L"직접", r, 13, false, 0x4A3F8F, 1); }
  slider(g, SR, L"크기", S.rad, RMIN, RMAX, L""); 
  if (S.mode) slider(g, SA, L"어두운 정도", S.aD, 20, 97, L"%"); else slider(g, SA, L"진하기", S.aC, 10, 90, L"%");
  { Rect r = box(HOLD); Pen e(rgb(0x4A3F8F), 2); GraphicsPath p; rr(p, Rect(21, r.Y + 6, 18, 18), 6); if (hold) { SolidBrush b(rgb(0x4A3F8F)); g.FillPath(&b, &p); Pen w(rgb(0xFFFFFF), 2.4f); Point v[3] = {Point(25, r.Y + 15), Point(29, r.Y + 19), Point(35, r.Y + 11)}; g.DrawLines(&w, v, 3); } g.DrawPath(&e, &p);
    txt(g, L"그 자리에 멈추기", Rect(46, r.Y, 200, 30), 14, false, 0x141A26); }
  Pen l(rgb(0xE3E0EC), 1); g.DrawLine(&l, 20, 412, 320, 412);
  static const wchar_t *K[5] = {L"켜고 끄기", L"모습 바꾸기", L"멈추기", L"작게", L"크게"};
  txt(g, L"어디서나 쓰는 키: Ctrl + Alt + 숫자", Rect(18, 418, 304, 24), 13, true, 0x141A26);
  for (int i = 0; i < 5; i++) { wchar_t t[32]; swprintf(t, 32, L"%d  %ls", i + 1, K[i]); txt(g, t, Rect(18 + (i % 3) * 104, 442 + (i / 3) * 21, 104, 21), 13, false, 0x4B5465); }
  if (logo) g.DrawImage(logo, Rect(20, 490, 20, 20));
  txt(g, L"만든 사람: 초등교사 홍지희", Rect(44, 489, 276, 22), 12, false, 0x4B5465);
}
static void re() { InvalidateRect(pn, 0, 0); }
static void setSl(int id, int x) {
  Rect r = box(id); double t = (x - r.X - 10) / (r.Width - 20.0); t = t < 0 ? 0 : t > 1 ? 1 : t;
  if (id == SR) S.rad = RMIN + (int)((RMAX - RMIN) * t + .5); else if (S.mode) S.aD = 20 + (int)(77 * t + .5); else S.aC = 10 + (int)(80 * t + .5);
}
static void act(int k) {   // 1 켜고 끄기 · 2 모습 · 3 멈추기 · 4 작게 · 5 크게
  if (k == 1) { S.on = !S.on; hold = 0; } if (k == 2) { S.mode = !S.mode; S.on = 1; } if (k == 3) { hold = S.on ? !hold : 0; }
  if (k == 4 || k == 5) S.rad = lim(S.rad + (k == 5 ? 20 : -20), RMIN, RMAX);
  if (k == 3) place(true); else paint(); save(); re();
}
static void fitWin(int x, int y) {
  RECT r = {0, 0, PW * dpi / 96, PH * dpi / 96}; AdjustWindowRectExForDpi(&r, WS_OVERLAPPED | WS_CAPTION | WS_SYSMENU | WS_MINIMIZEBOX, 0, WS_EX_TOPMOST, dpi);
  SetWindowPos(pn, 0, x, y, r.right - r.left, r.bottom - r.top, SWP_NOZORDER | SWP_NOACTIVATE);
}
static LRESULT CALLBACK PP(HWND h, UINT m, WPARAM w, LPARAM l) {
  int x = GET_X_LPARAM(l) * 96 / dpi, y = GET_Y_LPARAM(l) * 96 / dpi;
  switch (m) {
    case WM_PAINT: { PAINTSTRUCT ps; HDC dc = BeginPaint(h, &ps); RECT r; GetClientRect(h, &r); if (r.right > 0 && r.bottom > 0) { Bitmap bm(r.right, r.bottom, PixelFormat32bppRGB); { Graphics g(&bm); draw(g); } Graphics s(dc); s.DrawImage(&bm, 0, 0, r.right, r.bottom); } EndPaint(h, &ps); return 0; }
    case WM_ERASEBKGND: return 1;
    case WM_LBUTTONDOWN: { int i = hit(x, y);
      if (i == SR || i == SA) { drag = i; SetCapture(h); setSl(i, x); S.on = 1; paint(); }
      else if (i == ON) act(1); else if (i == HOLD) act(3);
      else if (i == M0 || i == M1) { S.mode = i - M0; S.on = 1; paint(); save(); }
      else if (i >= C0 && i < CX) { (S.mode ? S.cD : S.cC) = S.mode ? PALD[i - C0] : PALC[i - C0]; S.on = 1; paint(); save(); }
      else if (i == CX) { static COLORREF cu[16]; int &c = S.mode ? S.cD : S.cC; CHOOSECOLORW cc = {}; cc.lStructSize = sizeof cc; cc.hwndOwner = h; cc.lpCustColors = cu; cc.rgbResult = RGB(c >> 16 & 255, c >> 8 & 255, c & 255); cc.Flags = CC_RGBINIT | CC_FULLOPEN;
        ShowWindow(ov, SW_HIDE); if (ChooseColorW(&cc)) { c = GetRValue(cc.rgbResult) << 16 | GetGValue(cc.rgbResult) << 8 | GetBValue(cc.rgbResult); S.on = 1; } paint(); save(); }
      re(); return 0; }
    case WM_MOUSEMOVE: if (drag) { setSl(drag, x); re(); MSG q; if (!PeekMessageW(&q, h, WM_MOUSEMOVE, WM_MOUSEMOVE, PM_NOREMOVE)) paint(); } return 0;
    case WM_LBUTTONUP: if (drag) { drag = 0; ReleaseCapture(); paint(); save(); re(); } return 0;
    case WM_CAPTURECHANGED: drag = 0; return 0;
    case WM_SETCURSOR: if (LOWORD(l) == HTCLIENT) { POINT p; GetCursorPos(&p); ScreenToClient(h, &p); SetCursor(LoadCursor(0, hit(p.x * 96 / dpi, p.y * 96 / dpi) ? IDC_HAND : IDC_ARROW)); return 1; } break;
    case WM_MOUSEWHEEL: act(GET_WHEEL_DELTA_WPARAM(w) > 0 ? 5 : 4); return 0;
    case WM_HOTKEY: if (IsWindowEnabled(h)) act((int)w); return 0;
    case WM_TIMER: if (IsWindowEnabled(h)) place(false); return 0;   // 이 창을 끌어 옮기는 동안에도 따라오게
    case WM_KEYDOWN: if (w >= '1' && w <= '5') act(w - '0'); return 0;
    case WM_DPICHANGED: { dpi = HIWORD(w); RECT *r = (RECT *)l; fitWin(r->left, r->top); re(); return 0; }
    case WM_DISPLAYCHANGE: hold = 0; paint(); re(); return 0;      // 모니터를 꽂거나 뺐을 때
    case WM_APP + 1: ShowWindow(h, SW_RESTORE); SetForegroundWindow(h); return 0;
    case WM_SIZE: top(); return 0;
    case WM_DESTROY: save(); PostQuitMessage(0); return 0;
  }
  return DefWindowProcW(h, m, w, l);
}
static LRESULT CALLBACK OP(HWND h, UINT m, WPARAM w, LPARAM l) {
  if (m == WM_GETMINMAXINFO) { MINMAXINFO *i = (MINMAXINFO *)l; i->ptMaxTrackSize.x = i->ptMaxTrackSize.y = 32000; return 0; }   // 화면보다 큰 창 허락
  return m == WM_NCHITTEST ? HTTRANSPARENT : DefWindowProcW(h, m, w, l); }

int WINAPI wWinMain(HINSTANCE hi, HINSTANCE, LPWSTR, int) {
  HI = hi; CreateMutexW(0, 0, L"HongTeacherSpot");
  if (GetLastError() == ERROR_ALREADY_EXISTS) { HWND w = FindWindowW(L"HongSpotPanel", 0); if (w) { AllowSetForegroundWindow(ASFW_ANY); PostMessageW(w, WM_APP + 1, 0, 0); } return 0; }
  ULONG_PTR tk; GdiplusStartupInput gi; GdiplusStartup(&tk, &gi, 0); load();
  HRSRC rs = FindResourceW(hi, MAKEINTRESOURCEW(2), RT_RCDATA);
  if (rs) { DWORD n = SizeofResource(hi, rs); HGLOBAL mem = GlobalAlloc(GMEM_MOVEABLE, n); memcpy(GlobalLock(mem), LockResource(LoadResource(hi, rs)), n); GlobalUnlock(mem); IStream *st; if (!CreateStreamOnHGlobal(mem, TRUE, &st)) logo = Image::FromStream(st); }
  WNDCLASSEXW c = {}; c.cbSize = sizeof c; c.hInstance = hi; c.lpfnWndProc = PP; c.lpszClassName = L"HongSpotPanel"; c.hIcon = LoadIconW(hi, MAKEINTRESOURCEW(1));
  c.hIconSm = (HICON)LoadImageW(hi, MAKEINTRESOURCEW(1), IMAGE_ICON, 16, 16, 0); RegisterClassExW(&c);
  c.lpfnWndProc = OP; c.lpszClassName = L"HongSpotOverlay"; RegisterClassExW(&c);
  pn = CreateWindowExW(WS_EX_TOPMOST, L"HongSpotPanel", L"화면 스팟", WS_OVERLAPPED | WS_CAPTION | WS_SYSMENU | WS_MINIMIZEBOX, 0, 0, 100, 100, 0, 0, hi, 0);
  dpi = GetDpiForWindow(pn); if (!dpi) dpi = 96;
  RECT wa; SystemParametersInfoW(SPI_GETWORKAREA, 0, &wa, 0); fitWin(wa.right - PW * dpi / 96 - 40, wa.top + 40);
  ov = CreateWindowExW(WS_EX_LAYERED | WS_EX_TRANSPARENT | WS_EX_TOPMOST | WS_EX_TOOLWINDOW | WS_EX_NOACTIVATE, L"HongSpotOverlay", L"", WS_POPUP, 0, 0, 1, 1, 0, 0, hi, 0);
  int bad = 0; for (int i = 1; i <= 5; i++) if (!RegisterHotKey(pn, i, MOD_CONTROL | MOD_ALT | (i < 4 ? MOD_NOREPEAT : 0), '0' + i)) bad = 1;
  ShowWindow(pn, SW_SHOW); SetTimer(pn, 1, 15, 0); paint();
  if (bad) MessageBoxW(pn, L"Ctrl + Alt + 숫자 키 가운데 일부를 다른 프로그램이 쓰고 있어요.\n그 키는 이 창의 단추로 대신해 주세요.", L"화면 스팟", MB_OK | MB_ICONINFORMATION);
  timeBeginPeriod(1); DWORD t0 = GetTickCount(); MSG m;
  for (;;) {
    while (PeekMessageW(&m, 0, 0, 0, PM_REMOVE)) { if (m.message == WM_QUIT) { timeEndPeriod(1); return 0; } TranslateMessage(&m); DispatchMessageW(&m); }
    place(false);
    if (GetTickCount() - t0 > 400) { t0 = GetTickCount(); top(); }   // 슬라이드 쇼처럼 나중에 뜬 맨 위 창보다 위로
    MsgWaitForMultipleObjects(0, 0, FALSE, S.on ? 6 : 200, QS_ALLINPUT);
  }
}
