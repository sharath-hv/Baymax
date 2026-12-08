// Baymax's eyes, drawn live on a canvas that becomes the 3D device's screen.
// Ported from the eye study "Buddy Eyes · ESP32-C6 1.69″" (baymax-eyes-c6.html): same expressions,
// springy shape changes hidden behind a blink, wandering gaze, glow and gradient.
// The screen is 280 × 240 like the real panel; `scale` draws it sharper for the 3D texture.

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const mixC = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const rgba = (c, a = 1) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${clamp(a, 0, 1).toFixed(3)})`;
const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
const frand = (a, b) => a + (b - a) * Math.random();

// Teal eyes: gradient top / middle / bottom, glow, and the faint light behind them.
const PAL = { top: [176, 248, 255], mid: [52, 214, 240], bot: [0, 128, 178], glow: [0, 180, 230], bgIn: [6, 30, 40] };
const PINK = [255, 120, 170], PINK_D = [214, 48, 112];

// Eye shape: width, height, corner radius, top lid (0–1), lid tilt (− sad, + cross), bottom cut (0–1, a smile).
const E = (w, h, r, lt = 0, tilt = 0, lb = 0) => ({ w, h, r, lt, tilt, lb });
const BASE = { scale: 1, bias: 0, tilt: 0, gaze: 'wander', bounce: 0, blink: 1, bright: 1, speak: false, morph: false, heart: false };
const X = o => { const x = Object.assign({}, BASE, o); if (!x.R) x.R = Object.assign({}, x.L); return x; };
const EXPR = [
  X({ id: 'calm', name: 'Calm', L: E(68, 84, 26) }),
  X({ id: 'happy', name: 'Happy', L: E(72, 80, 28, 0, 0, 0.5), bounce: 1, bias: -0.1, blink: 1.2 }),
  X({ id: 'content', name: 'Content', L: E(72, 82, 36, 0, 0, 0.6), gaze: 'slow', blink: 2 }),
  X({ id: 'curious', name: 'Curious', L: E(64, 78, 24, 0.2, 0.3, 0), R: E(76, 92, 30), tilt: 7, gaze: 'hold' }),
  X({ id: 'surprised', name: 'Surprised', L: E(78, 96, 38), scale: 1.03, bias: -0.12, gaze: 'hold', blink: 3 }),
  X({ id: 'concerned', name: 'Concerned', L: E(64, 74, 24, 0.14, -0.55, 0), bias: 0.12, gaze: 'slow', blink: 1.3 }),
  X({ id: 'sleepy', name: 'Sleepy', L: E(72, 84, 26, 0.58, -0.12, 0.06), gaze: 'slow', blink: 0.6 }),
  X({ id: 'wink', name: 'Wink', L: E(70, 78, 35, 0, 0, 0.62), R: E(70, 84, 35, 0, 0, 0.2), bounce: 0.5, blink: 4, gaze: 'hold' }),
  X({ id: 'love', name: 'Love', heart: true, L: E(70, 84, 26), gaze: 'hold', blink: 1.5 }),
  X({ id: 'listening', name: 'Listening', L: E(74, 92, 30), scale: 1.04, gaze: 'hold', blink: 1.3, morph: true }),
  X({ id: 'thinking', name: 'Thinking', L: E(66, 80, 24, 0.14, 0, 0), gaze: 'think', morph: true }),
  X({ id: 'speaking', name: 'Speaking', L: E(70, 84, 26, 0, 0, 0.12), gaze: 'hold', speak: true, morph: true }),
];
const IDX = id => EXPR.findIndex(x => x.id === id);
// The feelings a tap picks from
const FEELINGS = ['calm', 'happy', 'content', 'curious', 'surprised', 'concerned', 'sleepy', 'wink', 'love'].map(IDX);
const KEYS = ['w', 'h', 'r', 'lt', 'tilt', 'lb'];

export function createEyes({ scale = 2, still = false, start = 'happy' } = {}) {
  const K = scale, W = 280 * K, H = 240 * K;
  const set = { grad: 0.8, hi: 0.6, glow: 9, bg: 0.7, size: 1.1, spacing: 118, soft: 6, spring: 0.45, idle: 0.6 };
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const F = mk(), ctx = F.getContext('2d');
  const LA = mk(), LB = mk(), la = LA.getContext('2d', { willReadFrequently: true }), lb = LB.getContext('2d', { willReadFrequently: true });

  const S0 = v => ({ x: v, v: 0 });
  const eyeS = e => { const o = {}; KEYS.forEach(k => { o[k] = S0(e[k]); }); return o; };
  let now = performance.now();
  let cur = Math.max(0, IDX(start)), feel = cur, pending = -1, exprStart = now, talk = 'idle';
  const sL = eyeS(EXPR[cur].L), sR = eyeS(EXPR[cur].R);
  if (!still) { sL.h.x = 8; sR.h.x = 8; } // wakes up from a thin line
  const face = { scale: S0(1), bias: S0(0), tilt: S0(0), gx: S0(0), gy: S0(0) };
  let bright = 1;
  let blinkT = -1, blinkLag = 0, nextBlink = now + 1200, forceDouble = false, bL = 0, bR = 0;
  let tgx = 0, tgy = 0, nextSac = 0, nextMicro = 0;
  let mod = { tilt: 0, gx: null, gy: 0, lb: 0, until: 0 }, nextIdle = now + 5000;
  let pointer = null, pointerUntil = 0;

  function sp(s, target, k, z, dt) {
    if (still) { s.x = target; s.v = 0; return; }
    const c = 2 * z * Math.sqrt(k), h = dt / 2;
    for (let i = 0; i < 2; i++) { s.v += (k * (target - s.x) - c * s.v) * h; s.x += s.v * h; }
  }
  const zeta = () => lerp(1.05, 0.5, set.spring);

  // A blink closes fast and opens slowly: 70 ms in, 35 ms shut, 150 ms out.
  function blinkVal(t) {
    if (t < 0) return 0;
    if (t < 70) { const u = t / 70; return u * u; }
    if (t < 105) return 1;
    if (t < 255) return 1 - easeOutCubic((t - 105) / 150);
    return 0;
  }
  function startBlink() { if (!still && blinkT < 0) { blinkT = 0; blinkLag = frand(0, 18); } }

  // A rough voice envelope so the eyes move like someone talking.
  function speechEnv(t) {
    const a = 0.5 + 0.5 * Math.sin(t * 9.3), b = 0.5 + 0.5 * Math.sin(t * 3.1 + 1.3), c = 0.5 + 0.5 * Math.sin(t * 17.7);
    const gate = Math.sin(t * 1.3) > -0.6 ? 1 : 0.15;
    return clamp((0.6 * a + 0.3 * c) * (0.4 + 0.6 * b) * gate, 0, 1);
  }

  // Most changes swap behind a blink; talking states morph directly.
  function applyExpr(i) { cur = i; pending = -1; exprStart = now; nextSac = 0; }
  function setExpr(i) {
    if (still || EXPR[i].morph) applyExpr(i);
    else if (blinkT >= 70) applyExpr(i);
    else { pending = i; startBlink(); }
  }

  function updateBlink(dms) {
    if (blinkT < 0 && now >= nextBlink) startBlink();
    if (blinkT >= 0) {
      const prev = blinkT; blinkT += dms;
      if (prev < 70 && blinkT >= 70 && pending >= 0) applyExpr(pending);
      if (blinkT > 255 + blinkLag) {
        blinkT = -1;
        if (forceDouble || Math.random() < 0.12) { forceDouble = false; nextBlink = now + 110; }
        else nextBlink = now + frand(2200, 5600) * EXPR[cur].blink;
      }
    }
    bL = blinkVal(blinkT);
    bR = blinkT < 0 ? 0 : blinkVal(blinkT - blinkLag);
  }

  function updateExpr(dt) {
    const Xp = EXPR[cur], z = zeta(), zf = Math.max(z, 0.75);
    const modOn = mod.until > 0 && now < mod.until;
    for (const k of KEYS) {
      let tl = Xp.L[k], tr = Xp.R[k];
      if (k === 'lb' && modOn && mod.lb) { tl = Math.max(tl, mod.lb); tr = Math.max(tr, mod.lb); }
      sp(sL[k], tl, 150, z, dt); sp(sR[k], tr, 150, z, dt);
    }
    sp(face.scale, Xp.scale, 110, z, dt);
    sp(face.bias, Xp.bias, 70, zf, dt);
    sp(face.tilt, Xp.tilt + (modOn ? mod.tilt : 0), 60, z, dt);
    bright += (Xp.bright - bright) * (1 - Math.exp(-3 * dt));
  }

  function updateGaze(dt) {
    const mode = EXPR[cur].gaze;
    let minMs = 700, maxMs = 3500;
    if (mode === 'hold') { minMs = 600; maxMs = 1500; }
    if (mode === 'think') { minMs = 1500; maxMs = 3000; }
    if (mode === 'slow') { minMs = 2500; maxMs = 6000; }
    if (pointer && now < pointerUntil) { tgx = pointer.x; tgy = pointer.y; }
    else if (mod.until > 0 && now < mod.until && mod.gx !== null) { tgx = mod.gx; tgy = mod.gy; }
    else if (now >= nextSac) {
      if (mode === 'hold') { tgx = frand(-0.08, 0.08); tgy = frand(-0.08, 0.08); }
      else if (mode === 'think') { tgx = (Math.random() < 0.5 ? 1 : -1) * frand(0.5, 0.9); tgy = frand(-0.8, -0.4); }
      else if (Math.random() < 0.35) { tgx = frand(-0.1, 0.1); tgy = frand(-0.1, 0.1); }
      else { tgx = frand(-1, 1); tgy = frand(-0.6, 0.6); }
      if (mode !== 'hold' && Math.random() < 0.2) startBlink();
      nextSac = now + frand(minMs, maxMs);
    }
    if (now >= nextMicro) {
      tgx = clamp(tgx + frand(-0.035, 0.035), -1, 1); tgy = clamp(tgy + frand(-0.03, 0.03), -1, 1);
      nextMicro = now + frand(250, 800);
    }
    const zg = Math.min(1.1, zeta() + 0.2);
    const kg = mode === 'slow' ? 120 : mode === 'think' ? 170 : 380;
    sp(face.gx, tgx, kg, zg, dt); sp(face.gy, tgy, kg, zg, dt);
  }

  // Small unprompted moments: a head tilt, a double blink, a glance, a little smile.
  function updateIdle() {
    if (mod.until > 0 && now >= mod.until) { mod = { tilt: 0, gx: null, gy: 0, lb: 0, until: 0 }; nextSac = now + frand(200, 700); }
    const g = EXPR[cur].gaze;
    if (g !== 'wander' && g !== 'slow') { nextIdle = Math.max(nextIdle, now + 3000); return; }
    if (now < nextIdle || mod.until > 0) return;
    const r = Math.random(), side = Math.random() < 0.5 ? -1 : 1;
    const base = { tilt: 0, gx: null, gy: 0, lb: 0, until: 0 };
    if (r < 0.3) mod = Object.assign(base, { tilt: side * frand(4, 7), until: now + 1500 });
    else if (r < 0.55) { startBlink(); forceDouble = true; }
    else if (r < 0.8) mod = Object.assign(base, { gx: side * frand(0.75, 1), gy: frand(-0.35, 0.15), until: now + 1200 });
    else mod = Object.assign(base, { lb: 0.24, until: now + 1000 });
    nextIdle = now + frand(6000, 14000) / set.idle;
  }

  const lin = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col, a = 1]) => g.addColorStop(o, rgba(col, a))); return g; };
  const rad = (c, x, y, r0, r1, stops) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, col, a = 1]) => g.addColorStop(o, rgba(col, a))); return g; };
  function heartPath(c, cx, cy, s, sy = 1) {
    c.beginPath(); c.moveTo(cx, cy + s * 0.85 * sy);
    c.bezierCurveTo(cx - s * 1.25, cy + s * 0.05 * sy, cx - s * 0.85, cy - s * 0.95 * sy, cx, cy - s * 0.38 * sy);
    c.bezierCurveTo(cx + s * 0.85, cy - s * 0.95 * sy, cx + s * 1.25, cy + s * 0.05 * sy, cx, cy + s * 0.85 * sy);
    c.closePath();
  }
  function smin(a, b, k) { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; }
  const smax = (a, b, k) => -smin(-a, -b, k);

  // Each eye: a rounded pill from a distance field, minus the eyelid line, minus the smile curve,
  // joined with a smooth maximum so every cut corner is rounded. The same distance gives the glow.
  function drawEye(c, cx, cy, s, isLeft, S, b, env, Xp, t) {
    c.clearRect(0, 0, W, H);
    const e = {}; KEYS.forEach(k => { e[k] = s[k].x; });
    if (Xp.heart) {
      const size = Math.min(e.w, e.h) * S * 0.62 * (1 + (still ? 0 : 0.06 * Math.sin(t * TAU * 1.4)));
      heartPath(c, cx, cy, size, Math.max(0.08, 1 - 0.94 * b));
      c.fillStyle = lin(c, 0, cy - size, 0, cy + size, [[0, [255, 184, 212]], [0.5, PINK], [1, PINK_D]]);
      c.fill();
      c.save(); c.globalCompositeOperation = 'source-atop';
      const hx = cx - size * 0.45, hy = cy - size * 0.45;
      c.fillStyle = rad(c, hx, hy, 0, size * 0.6, [[0, [255, 255, 255], 0.6 * set.hi], [1, [255, 255, 255], 0]]);
      c.fillRect(cx - size * 1.4, cy - size, size * 2.8, size * 2);
      c.restore();
      return;
    }
    const w = e.w * S * (1 + 0.06 * b);
    let h = e.h * S * (1 - 0.94 * b) * (1 - 0.05 * env);
    if (h < 5 * K) h = 5 * K;
    const hw = w / 2, hh = h / 2, r = Math.min(hw, hh);
    const lt = clamp(e.lt, 0, 1), lbc = clamp(e.lb, 0, 1);
    const hasLid = lt > 0.01 || Math.abs(e.tilt) > 0.01, hasBot = lbc > 0.01;
    const base = -hh + h * lt, tp = e.tilt * h * 0.35;
    const yIn = base + tp, yOut = base - tp;
    const yl = isLeft ? yOut : yIn, yr = isLeft ? yIn : yOut;
    const sl = (yr - yl) / w, ym = (yl + yr) / 2, inv = 1 / Math.sqrt(1 + sl * sl);
    const arch = clamp((lbc - 0.2) / 0.4, 0, 1);
    const ery = h * 0.5, erx = w * 0.3, ecy = hh + ery - lbc * h, emin = Math.min(erx, ery), flatY = hh - lbc * h;
    const k = set.soft * S;
    const G = set.glow * K, gA = 0.85 * (0.9 + 0.1 * Math.sin(t * TAU / 4.5)), gL = Math.max(1, G * 0.45);
    const pad = Math.ceil(G * 2.4 + 2);
    const bx = Math.max(0, Math.floor(cx - hw - pad)), by = Math.max(0, Math.floor(cy - hh - pad));
    const bw = Math.min(W, Math.ceil(cx + hw + pad)) - bx, bh = Math.min(H, Math.ceil(cy + hh + pad)) - by;
    if (bw <= 0 || bh <= 0) return;
    const img = c.createImageData(bw, bh), D = img.data;
    const d = set.grad;
    const top = mixC(PAL.mid, PAL.top, d), bot = mixC(PAL.mid, PAL.bot, d), gc = PAL.glow;
    const hx = -w * 0.2 - face.gx.x * 3 * K, hy = -hh + Math.min(h * 0.28, 22 * K), hr = Math.max(4 * K, Math.min(w, h) * 0.42), hiA = 0.55 * set.hi;
    for (let py = 0; py < bh; py++) {
      const ly = by + py + 0.5 - cy;
      const tY = clamp((ly + hh) / h, 0, 1);
      const rowC = tY < 0.5 ? mixC(top, PAL.mid, tY * 2) : mixC(PAL.mid, bot, (tY - 0.5) * 2);
      const u = clamp((tY - 0.55) / 0.45, 0, 1), shade = 1 - 0.28 * d * u * u * (3 - 2 * u);
      const qy = Math.abs(ly) - hh + r;
      let i = py * bw * 4;
      for (let px = 0; px < bw; px++, i += 4) {
        const lx = bx + px + 0.5 - cx;
        const qx = Math.abs(lx) - hw + r;
        const ox = qx > 0 ? qx : 0, oy = qy > 0 ? qy : 0;
        let dist = Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(qx, qy), 0) - r;
        if (hasLid) dist = smax(dist, (ym + sl * lx - ly) * inv, k);
        if (hasBot) {
          const ex = lx / erx, ey = (ly - ecy) / ery;
          const dEll = -(Math.sqrt(ex * ex + ey * ey) - 1) * emin, dFlat = ly - flatY;
          dist = smax(dist, arch >= 1 ? dEll : arch <= 0 ? dFlat : lerp(dFlat, dEll, arch), k * (1 + arch));
        }
        const cov = dist < -0.5 ? 1 : dist > 0.5 ? 0 : 0.5 - dist;
        const ga = dist > 0 ? gA * Math.exp(-dist / gL) : 0;
        if (cov <= 0 && ga < 0.004) continue;
        let R = rowC[0], Gc = rowC[1], B = rowC[2];
        const dx = lx - hx, dy = ly - hy, dd = Math.sqrt(dx * dx + dy * dy) / hr;
        if (dd < 1) { const a = hiA * (1 - dd); R += (255 - R) * a; Gc += (255 - Gc) * a; B += (255 - B) * a; }
        R *= shade; Gc *= shade; B *= shade;
        const gw = ga * (1 - cov), A = cov + gw;
        D[i] = (R * cov + gc[0] * gw) / A; D[i + 1] = (Gc * cov + gc[1] * gw) / A; D[i + 2] = (B * cov + gc[2] * gw) / A; D[i + 3] = A * 255;
      }
    }
    c.putImageData(img, bx, by);
  }

  function render(t) {
    const Xp = EXPR[cur], CX = W / 2, CY = H / 2;
    const bgc = mixC([0, 0, 0], PAL.bgIn, set.bg);
    const g = ctx.createRadialGradient(CX, CY - 15 * K, 8 * K, CX, CY, Math.max(W, H) * 0.55);
    g.addColorStop(0, rgba(bgc)); g.addColorStop(1, '#000');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    const breathe = still ? 1 : 1 + 0.012 * Math.sin(t * TAU / 4.5);
    const tau = (now - exprStart) / 1000;
    const hop = still ? 0 : Xp.bounce * 7 * K * Math.abs(Math.sin(Math.PI * 2.4 * tau)) * Math.exp(-2 * tau);
    const env = Xp.speak && !still ? speechEnv(t) : 0;
    const gx = face.gx.x, gy = clamp(face.gy.x + face.bias.x, -1.3, 1.3);
    const S = set.size * face.scale.x * breathe * K;
    const ox = gx * 30 * K, oy = gy * 18 * K - hop - env * 2.5 * K, cy = CY - 4 * K + oy;
    drawEye(la, CX - set.spacing * K / 2 + ox, cy, sL, true, S * (1 - 0.07 * gx), bL, env, Xp, t);
    drawEye(lb, CX + set.spacing * K / 2 + ox, cy, sR, false, S * (1 + 0.07 * gx), bR, env, Xp, t);

    ctx.save();
    ctx.translate(CX, CY - 2 * K); ctx.rotate(face.tilt.x * Math.PI / 180); ctx.translate(-CX, -(CY - 2 * K));
    if (Xp.heart) { ctx.shadowColor = rgba(PINK, 0.85); ctx.shadowBlur = set.glow * K; }
    ctx.drawImage(LA, 0, 0); ctx.drawImage(LB, 0, 0);
    ctx.restore();
    if (bright < 0.995) { ctx.fillStyle = `rgba(0,0,0,${(1 - bright).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
  }

  let last = performance.now();
  return {
    canvas: F,
    // Draw one frame
    update(ms) {
      now = ms;
      const dt = clamp((ms - last) / 1000, 0, 0.05); last = ms;
      if (!still) { updateBlink(dt * 1000); updateGaze(dt); updateIdle(); }
      updateExpr(dt);
      render(ms / 1000);
    },
    // Tap: a different feeling each time, picked at random
    randomFeeling() {
      const pool = FEELINGS.filter(i => i !== feel && i !== pending);
      feel = pool[Math.floor(Math.random() * pool.length)];
      if (talk === 'idle') setExpr(feel);
      return EXPR[feel].name;
    },
    // While Baymax listens, thinks or speaks, the eyes show it; then they return to the last feeling
    talk(state) {
      if (state === talk) return;
      talk = state;
      setExpr(state === 'idle' ? feel : Math.max(0, IDX(state)));
    },
    // Eyes follow the mouse while it's over Baymax (x, y from −1 to 1)
    look(x, y) { pointer = { x: clamp(x, -1, 1), y: clamp(y, -1, 1) }; pointerUntil = performance.now() + 1200; },
  };
}

// A still picture of the eyes (calm, centred) inside a round screen, for small avatars.
// Drawn once and reused, so it never animates.
let stillPic = null;
export function eyesPicture() {
  if (stillPic) return stillPic;
  const e = createEyes({ scale: 1, still: true, start: 'calm' });
  const t0 = performance.now();
  for (let i = 0; i < 60; i++) e.update(t0 + i * 16);
  const N = 192, c = document.createElement('canvas'); c.width = N; c.height = N;
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
  x.beginPath(); x.arc(N / 2, N / 2, N / 2, 0, TAU); x.clip();
  x.drawImage(e.canvas, 20, 0, 240, 240, 0, 0, N, N);
  stillPic = c.toDataURL('image/png');
  return stillPic;
}
