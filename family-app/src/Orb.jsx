import { useEffect, useRef } from 'react';

// Buddy's AI orb for the Home screen: a softly rippling wireframe sphere in the app's aurora
// colours (cyan → violet → lavender), with a few Buddy-yellow sparks, drawn live on a canvas.
// state: idle | listening | thinking | speaking. calm: once the doctor call is booked.

const LAT = 30, LON = 46, BUCKETS = 10;
const STOPS = [[56, 189, 248], [124, 92, 255], [167, 139, 250]]; // aurora cyan, aurora violet, lavender
const YELLOW = [255, 210, 63]; // Buddy yellow

function mix(t) {
  const x = Math.min(0.999, Math.max(0, t)) * (STOPS.length - 1), i = Math.floor(x), f = x - i;
  const a = STOPS[i], b = STOPS[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f].map(Math.round);
}
const PAL = Array.from({ length: BUCKETS }, (_, i) => mix(i / (BUCKETS - 1)));
// Light theme: deeper ink so the mesh reads on a pale ground (cyan → violet → indigo)
const STOPS_L = [[2, 132, 199], [91, 63, 224], [75, 47, 176]];
const PAL_L = Array.from({ length: BUCKETS }, (_, i) => {
  const x = Math.min(0.999, i / (BUCKETS - 1)) * 2, k = Math.floor(x), f = x - k, a = STOPS_L[k], b = STOPS_L[k + 1];
  return [0, 1, 2].map(n => Math.round(a[n] + (b[n] - a[n]) * f));
});
const AMBER = [214, 140, 0]; // Buddy yellow, darkened for the light theme

// a fixed cloud of particles around the sphere
const DOTS = Array.from({ length: 170 }, (_, i) => {
  const r = Math.random;
  return { a: r() * Math.PI * 2, d: 1.06 + Math.pow(r(), 1.8) * 0.3, s: 0.4 + r() * 0.9, p: r() * 6.28, k: i, y: r() < 0.12 };
});

export default function Orb({ state = 'idle', calm = false, onClick, label }) {
  const ref = useRef(null);
  const live = useRef({ state, calm });
  live.current = { state, calm };

  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d');
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, t = 0, last = performance.now(), amp = 1, spin = 1;
    const P = new Float32Array((LAT + 1) * (LON + 1) * 3); // projected x, y, z

    const frame = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const st = live.current.state;
      const tAmp = (st === 'speaking' ? 1.7 : st === 'thinking' ? 1.15 : st === 'listening' ? 1.3 : 0.8) * (live.current.calm ? 0.85 : 1);
      const tSpin = st === 'thinking' ? 2.6 : st === 'speaking' ? 1.6 : 1;
      amp += (tAmp - amp) * Math.min(1, dt * 3); spin += (tSpin - spin) * Math.min(1, dt * 3);
      t += dt * (0.42 + 0.3 * (spin - 1)) * (still ? 0 : 1);

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.31;

      // sphere vertices with a wavy, breathing surface
      const ry = t * 0.3 * spin, cY = Math.cos(ry), sY = Math.sin(ry), tilt = 0.08, cX = Math.cos(tilt), sX = Math.sin(tilt);
      for (let i = 0; i <= LAT; i++) {
        const th = (i / LAT) * Math.PI, st0 = Math.sin(th), ct0 = Math.cos(th);
        for (let j = 0; j <= LON; j++) {
          const ph = (j / LON) * Math.PI * 2;
          let x = st0 * Math.cos(ph), y = ct0, z = st0 * Math.sin(ph);
          const n = 0.07 * Math.sin(4 * x + 2.1 * t) * Math.cos(3 * y - 1.4 * t)
                  + 0.055 * Math.sin(5 * z + 3 * y + 1.2 * t)
                  + 0.04 * Math.sin(7 * x - 5 * z + 1.7 * t)
                  + 0.03 * Math.sin(9 * y + 4 * x - 2.3 * t);
          const r = 1 + n * amp;
          x *= r; y *= r; z *= r;
          const x1 = x * cY + z * sY, z1 = -x * sY + z * cY;      // spin around the vertical axis
          const y2 = y * cX - z1 * sX, z2 = y * sX + z1 * cX;     // tilt towards the viewer
          const persp = 3.2 / (3.2 - z2);
          const k = (i * (LON + 1) + j) * 3;
          P[k] = cx + x1 * R * persp; P[k + 1] = cy + y2 * R * persp; P[k + 2] = z2;
        }
      }

      const light = document.documentElement.dataset.theme === 'light';
      const pal = light ? PAL_L : PAL;
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
      ctx.lineWidth = light ? 0.6 : 0.55;
      const colourOf = (x, y) => Math.max(0, Math.min(BUCKETS - 1, Math.round(((x - cx) + (y - cy)) / (2.1 * R) * (BUCKETS - 1) + (BUCKETS - 1) / 2)));
      for (let pass = 0; pass < 2; pass++) {          // pass 0: back of sphere (dim), pass 1: front
        const paths = PAL.map(() => new Path2D());
        const seg = (a, b) => {
          const za = P[a + 2], zb = P[b + 2], front = za + zb > 0;
          if (front !== (pass === 1)) return;
          const p = paths[colourOf(P[a], P[a + 1])];
          p.moveTo(P[a], P[a + 1]); p.lineTo(P[b], P[b + 1]);
        };
        for (let i = 0; i <= LAT; i++) for (let j = 0; j <= LON; j++) {
          const k = (i * (LON + 1) + j) * 3;
          if (j < LON) seg(k, k + 3);
          if (i < LAT) seg(k, k + (LON + 1) * 3);
        }
        const a = light ? (pass ? 0.55 : 0.12) : (pass ? 0.5 : 0.1);
        paths.forEach((p, i) => { const c = pal[i]; ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${a})`; ctx.stroke(p); });
      }

      // tiny bright points where the grid lines cross, on the front
      for (let i = 1; i < LAT; i += 3) for (let j = 0; j < LON; j += 3) {
        const k = (i * (LON + 1) + j) * 3; if (P[k + 2] < 0.1) continue;
        const c = pal[colourOf(P[k], P[k + 1])];
        ctx.fillStyle = light ? `rgba(${c[0]},${c[1]},${c[2]},0.6)` : `rgba(${Math.min(255, c[0] + 80)},${Math.min(255, c[1] + 80)},${Math.min(255, c[2] + 40)},0.5)`;
        ctx.fillRect(P[k] - 0.6, P[k + 1] - 0.6, 1.2, 1.2);
      }

      // particle cloud around the sphere
      for (const d of DOTS) {
        const a = d.a + t * 0.05 * (d.k % 2 ? 1 : -1), rr = R * (d.d + 0.02 * Math.sin(t * 1.3 + d.p) * amp);
        const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
        const c = d.y ? (light ? AMBER : YELLOW) : pal[colourOf(x, y)], tw = (d.y ? 0.45 : 0.25) + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + d.p));
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${tw})`;
        ctx.beginPath(); ctx.arc(x, y, d.s, 0, 6.283); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';

      if (!still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <button className="orb-btn" data-state={state} data-calm={calm ? 'true' : 'false'} onClick={onClick} aria-label={label}>
      <span className="orb-halo" aria-hidden="true" />
      <span className="orb-ring r1" aria-hidden="true" />
      <span className="orb-ring r2" aria-hidden="true" />
      <canvas ref={ref} className="orb-canvas" aria-hidden="true" />
    </button>
  );
}
