/* 만든 사람: 초등교사 홍지희 — 3D 화면 안에 로고를 함께 그리는 렌더러.
   로고는 화면 위에 얹은 그림이 아니라 3D 그림의 한 부분이라, 화면 요소를 지워도 화면을 찍어도 함께 남아요.
   자리: 글·단추에 가리지 않는 모서리를 스스로 고름(canvas의 data-hjm="자리:크기:가장자리에서"(예 "t:18:3", 크기는 "4%"처럼 너비의 비율도 됨)로 정할 수 있음). */
export function make(T, D, K) {
  let h = 7; for (let i = 0; i < D.length; i++) h = (h * 31 + D.charCodeAt(i)) >>> 0;
  const good = h === K, img = new Image(), wait = new Set(); let tex = null;
  img.onload = () => { tex = new T.Texture(img); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; tex.needsUpdate = true; wait.forEach(f => f()); wait.clear() }; img.src = D;
  const POS = { tr: [1, 0], tl: [0, 0], br: [1, 1], bl: [0, 1], tr2: [1, .13], tl2: [0, .13], r: [1, .3], l: [0, .3], r2: [1, .5], l2: [0, .5], r3: [1, .7], l3: [0, .7], t: [.5, 0], b: [.5, 1] };
  const seen = e => { try { return e.checkVisibility ? e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true } catch (x) { return true } };
  const alpha = c => !c || c === 'none' || c === 'transparent' ? 0 : (c = /rgba\(.*?,\s*([\d.]+)\)$/.exec(c)) ? +c[1] : 1;
  function paints(e) {
    if (!seen(e)) return false; const s = getComputedStyle(e); if (+s.opacity < .06) return false;
    if (e instanceof SVGElement) return e.tagName !== 'svg' && e.tagName !== 'g' && ((alpha(s.fill) > .06 && +s.fillOpacity > .06) || (alpha(s.stroke) > .06 && +s.strokeOpacity > .06));
    if (/^(IMG|BUTTON|INPUT|VIDEO|CANVAS|SELECT|TEXTAREA)$/.test(e.tagName)) return true;
    if (alpha(s.backgroundColor) > .06 || s.backgroundImage !== 'none') return true;
    for (const n of e.childNodes) if (n.nodeType === 3 && n.data.trim()) return true; return false
  }
  return class extends T.WebGLRenderer {
    constructor(o) {
      super(o); const R = this, cv = R.domElement, base = R.render.bind(R), v = new T.Vector4(), z = new T.Vector2();
      const sc = new T.Scene(), cam = new T.OrthographicCamera(0, 1, 1, 0, -1, 1), m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ transparent: true, opacity: .9, depthTest: false, depthWrite: false, toneMapped: false, fog: false })); m.frustumCulled = false; sc.add(m);
      let at = 'tr', bad = 0, last = null, seenAt = 0, first = true;
      /* 로고 네모(캔버스 안, CSS 픽셀) */
      const size = (w, h) => Math.max(24, Math.min(54, Math.min(w, h) * .078)), box = (k, w, h) => { const f = (cv.dataset.hjm || '').split(':'), s = /%/.test(f[1]) ? parseFloat(f[1]) / 100 * w : +f[1] || size(w, h), g = f[2] ? +f[2] : Math.max(6, s * .24), p = POS[k] || POS.tr; return [g + (w - s - 2 * g) * p[0], g + (h - s - 2 * g) * p[1], s] };
      const covered = (k, r, W, H, es) => { const thru = getComputedStyle(cv).pointerEvents === 'none';
        const [x, y, s] = box(k, W, H), q = r.width / W, L = r.left + x * q, U = r.top + y * q, S = s * q;
        for (const [a, b] of [[.5, .5], [.12, .12], [.88, .12], [.12, .88], [.88, .88]]) { const X = L + S * a, Y = U + S * b; if (X < 0 || Y < 0 || X >= innerWidth || Y >= innerHeight) { if (r.width <= innerWidth + 2 && r.height <= innerHeight + 2) continue; return true } for (const e of document.elementsFromPoint(X, Y)) { if (e === cv) break; if (e.contains(cv)) { if (thru) break; return true } if (paints(e)) return true } }
        for (const e of es) { const b = e.getBoundingClientRect(); if (b.width && b.left < L + S && b.right > L && b.top < U + S && b.bottom > U && paints(e)) return true } return false
      };
      const look = () => { const fx = (cv.dataset.hjm || '').split(':')[0]; if (POS[fx]) { const c = at !== fx; at = fx; return c } const r = cv.getBoundingClientRect(), W = cv.clientWidth, H = cv.clientHeight; if (!r.width || !W || r.bottom < 40 || r.top > innerHeight - 40) return false;
        const p = cv.parentElement, es = [...((p && p !== document.body && p.parentElement) || p || cv).querySelectorAll('*')].filter(e => e !== cv && !e.contains(cv) && !(e instanceof SVGElement) && e.childNodes.length && getComputedStyle(e).pointerEvents === 'none' && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()));
        if (!covered(at, r, W, H, es)) { bad = 0; first = false; return false } if (!first && ++bad < 2) return false; bad = 0; first = false;
        for (const k in POS) if (k !== at && !covered(k, r, W, H, es)) { at = k; return true } return false };
      const mark = () => {
        if (!tex || R.getRenderTarget()) return; let W = cv.clientWidth, H = cv.clientHeight; const F = R.hjFix;
        if (F) { W = F.w; H = F.h } else if (!cv.isConnected || W < 150 || H < 110 || Math.abs(cv.width / cv.height / (W / H) - 1) > .03) return;
        R.getViewport(v); R.getSize(z); if (Math.abs(v.z - z.x) > 1.5 || Math.abs(v.w - z.y) > 1.5) return;
        const [x, y, s] = F ? box(F.at || 'tr', W, H) : box(at, W, H); if (m.material.map !== tex) { m.material.map = tex; m.material.needsUpdate = true } cam.right = W; cam.top = H; cam.updateProjectionMatrix(); m.position.set(x + s / 2, H - y - s / 2, 0); m.scale.set(s, s, 1);
        const a = R.autoClear, S = R.shadowMap, u = S.autoUpdate, n = S.needsUpdate, c = R.clippingPlanes, t = R.getScissorTest(); R.autoClear = false; S.autoUpdate = false; S.needsUpdate = false; R.clippingPlanes = []; if (t) R.setScissorTest(false); base(sc, cam); R.autoClear = a; S.autoUpdate = u; S.needsUpdate = n; R.clippingPlanes = c; if (t) R.setScissorTest(true)
      };
      const again = () => { if (last && cv.isConnected && !R.getRenderTarget()) { base(last[0], last[1]); mark() } };
      R.render = (s, c) => { if (!good) return; base(s, c); if (R.getRenderTarget()) return; if (!tex) wait.add(R.hjFix ? () => R.hjReady && R.hjReady() : again); if (!R.hjFix && cv.isConnected) { last = [s, c]; const n = performance.now(); if (first || n - seenAt > 1500) { seenAt = n; look() } } mark() };
      const d = R.dispose.bind(R), iv = setInterval(() => { if (document.hidden || !last || !cv.isConnected || performance.now() - seenAt < 1400) return; seenAt = performance.now(); if (look()) again() }, 1500); R.dispose = () => { clearInterval(iv); last = null; d() }
    }
  }
}
