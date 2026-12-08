import { useEffect, useRef, useState } from 'react';
import Orb from './Orb.jsx';
import { createEyes } from './eyes.js';

// Baymax as a real 3D device on the Home screen (model: public/models/baymax.glb).
// Tap: the eyes change to a random expression (see eyes.js). Drag or arrow keys: turn it; it springs back.
// It floats gently; the eyes blink, look around and follow the mouse; the screen glows brighter while listening or speaking.
// state: idle | listening | thinking | speaking. With reduced motion it holds still (drag still works).
// If WebGL isn't available, the old wireframe orb shows instead.

const MODEL = '/models/baymax.glb';

export default function Bot3D({ state = 'idle', calm = false, onClick, label }) {
  const wrap = useRef(null), cv = useRef(null);
  const live = useRef({ state, calm });
  live.current = { state, calm };
  const ctl = useRef({ yaw: 0, pitch: 0, vYaw: 0, drag: false });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const eyesRef = useRef(null), shadowRef = useRef(null);
  const [mood, setMood] = useState('');

  useEffect(() => {
    let dead = false, cleanup = () => {};
    (async () => {
      try {
        const THREE = await import('three');
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
        if (dead || !cv.current) return;
        const canvas = cv.current;
        const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTex;

        const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 20);
        camera.position.set(0, 0.02, 3.8);
        // key light from top-left, cool rim from behind so the black body reads on a dark page
        const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-2, 3, 4); scene.add(key);
        const rim = new THREE.DirectionalLight(0x8fdcff, 2.2); rim.position.set(2.5, 1.5, -3); scene.add(rim);
        const rim2 = new THREE.DirectionalLight(0xb7a4ff, 1.4); rim2.position.set(-3, -1, -2.5); scene.add(rim2);

        const gltf = await new GLTFLoader().loadAsync(MODEL);
        if (dead) { renderer.dispose(); return; }
        const model = gltf.scene;
        // centre it and scale so its widest side is 1 unit
        const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
        model.position.sub(mid);
        const pivot = new THREE.Group(), holder = new THREE.Group();
        holder.add(model); holder.scale.setScalar(1 / Math.max(size.x, size.y, size.z));
        pivot.add(holder); scene.add(pivot);

        // the screen: Baymax's live eyes, drawn on a canvas and used as the screen's glow
        let screen = null, faceTex = null;
        model.traverse(o => { if (o.isMesh && o.material && o.material.name === 'Screen_Glass') screen = o.material; });
        const eyes = createEyes({ scale: 2, still });
        if (screen && screen.emissiveMap) {
          faceTex = new THREE.CanvasTexture(eyes.canvas);
          faceTex.flipY = screen.emissiveMap.flipY; faceTex.colorSpace = THREE.SRGBColorSpace; faceTex.anisotropy = 4;
          screen.emissiveMap.dispose(); screen.emissiveMap = faceTex; screen.needsUpdate = true;
          eyesRef.current = eyes;
        }
        const baseGlow = screen ? screen.emissiveIntensity : 1;

        const resize = () => {
          const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
          renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
        };
        const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

        // only animate while on screen and the tab is visible
        let visible = true;
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
        io.observe(canvas);

        let raf = 0, last = performance.now(), t = 0, glow = 1, lift = 0, look = 0;
        const frame = now => {
          raf = requestAnimationFrame(frame);
          if (!visible || document.hidden) { last = now; return; }
          const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
          const { state: st } = live.current, c = ctl.current;
          const light = document.documentElement.dataset.theme === 'light';
          renderer.toneMappingExposure = light ? 1.05 : 1.15;
          scene.environmentIntensity = light ? 0.45 : 0.3; // soft reflections keep the body satin black
          rim.intensity = light ? 0.9 : 2.2; rim2.intensity = light ? 0.5 : 1.4;

          // drag spin with a little momentum, then ease back to facing front
          if (!c.drag) {
            c.yaw += c.vYaw; c.vYaw *= 0.9;
            if (Math.abs(c.vYaw) < 0.002) { c.yaw += (0 - c.yaw) * Math.min(1, dt * 2.2); c.pitch += (0 - c.pitch) * Math.min(1, dt * 2.2); }
          }
          const m = still ? 0 : 1;
          const tLook = st === 'thinking' ? -0.14 : st === 'listening' ? 0.06 : 0;
          look += (tLook - look) * Math.min(1, dt * 4);
          const tLift = st === 'speaking' ? 0.035 * Math.sin(t * 7) : 0;
          lift += (tLift - lift) * Math.min(1, dt * 8);
          pivot.rotation.y = c.yaw + m * 0.22 * Math.sin(t * 0.45);
          pivot.rotation.x = c.pitch + look + m * 0.04 * Math.sin(t * 0.7 + 1);
          pivot.position.y = m * (0.035 * Math.sin(t * 1.3) + lift);
          // shadow: smaller and lighter as Baymax rises, fuller as it settles
          const sh = shadowRef.current;
          if (sh) { const up = pivot.position.y; sh.style.transform = `scale(${(1 - up * 3).toFixed(3)}, ${(1 - up * 2).toFixed(3)})`; sh.style.opacity = (1 - up * 6).toFixed(3); }

          // screen glow by state
          const tGlow = st === 'speaking' ? 1.35 + 0.15 * Math.sin(t * 9) : st === 'listening' ? 1.3 : st === 'thinking' ? 1.1 : 1;
          glow += (tGlow - glow) * Math.min(1, dt * 6);
          if (screen) screen.emissiveIntensity = baseGlow * glow;

          // eyes: follow the talk state, then draw this frame onto the screen
          if (faceTex) { eyes.talk(st); eyes.update(now); faceTex.needsUpdate = true; }
          renderer.render(scene, camera);
        };
        raf = requestAnimationFrame(frame);
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
          model.traverse(o => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach(mm => { Object.values(mm).forEach(v => v && v.isTexture && v.dispose()); mm.dispose(); }); } });
          eyesRef.current = null; if (faceTex) faceTex.dispose(); envTex.dispose(); pmrem.dispose(); renderer.dispose();
        };
      } catch (e) {
        if (!dead) setFailed(true);
      }
    })();
    return () => { dead = true; cleanup(); };
  }, []);

  // pointer: a short tap changes the expression; a drag turns Baymax; the eyes follow a hovering mouse
  const down = useRef(null);
  const onPointerDown = e => {
    down.current = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: false, id: e.pointerId };
    const c = ctl.current; c.drag = true; c.vYaw = 0;
  };
  const onPointerMove = e => {
    if (e.pointerType === 'mouse' && eyesRef.current) {
      const r = e.currentTarget.getBoundingClientRect();
      eyesRef.current.look(((e.clientX - r.left) / r.width - 0.5) * 2.4, ((e.clientY - r.top) / r.height - 0.5) * 2.4);
    }
    const d = down.current; if (!d || d.id !== e.pointerId) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) { d.moved = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {} }
    if (!d.moved) return;
    const c = ctl.current, dx = e.clientX - d.lx, dy = e.clientY - d.ly;
    c.yaw += dx * 0.012; c.vYaw = dx * 0.012;
    if (e.pointerType === 'mouse') c.pitch = Math.max(-0.5, Math.min(0.5, c.pitch + dy * 0.006));
    d.lx = e.clientX; d.ly = e.clientY;
  };
  const end = () => { ctl.current.drag = false; };
  const onClickBtn = e => {
    const d = down.current; down.current = null;
    if (d && d.moved) { e.preventDefault(); return; }
    if (eyesRef.current) { const f = eyesRef.current.randomFeeling().toLowerCase(); setMood(f === 'wink' ? 'Baymax winks.' : f === 'love' ? 'Baymax shows heart eyes.' : 'Baymax looks ' + f + '.'); }
    onClick && onClick(e);
  };
  const onKeyDown = e => {
    const c = ctl.current;
    if (e.key === 'ArrowLeft') { e.preventDefault(); c.vYaw = -0.12; }
    if (e.key === 'ArrowRight') { e.preventDefault(); c.vYaw = 0.12; }
  };

  if (failed) return <Orb state={state} calm={calm} onClick={onClick} label={label} />;

  return (
    <button ref={wrap} className="orb-btn bot-btn" data-state={state} data-calm={calm ? 'true' : 'false'} data-ready={ready ? 'true' : 'false'}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={end} onPointerCancel={() => { end(); down.current = null; }} onLostPointerCapture={end}
      onClick={onClickBtn} onKeyDown={onKeyDown} aria-label={label} aria-describedby="bot-hint">
      <span id="bot-hint" className="sr">Tap to change its expression. Drag or use the left and right arrow keys to turn Baymax.</span>
      <span className="sr" aria-live="polite">{mood}</span>
      <span className="bot-stage" aria-hidden="true" />
      <span className="orb-halo" aria-hidden="true" />
      <span className="orb-ring r1" aria-hidden="true" />
      <span className="orb-ring r2" aria-hidden="true" />
      <span ref={shadowRef} className="bot-shadow" aria-hidden="true" />
      <canvas ref={cv} className="bot-canvas" aria-hidden="true" />
    </button>
  );
}
