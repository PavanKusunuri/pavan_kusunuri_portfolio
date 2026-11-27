import { useEffect, useRef } from "react";

import { createEngine } from "../gl/engine";
import { SCENES, SHAPE_ROTATION } from "../gl/scenes";
import { usePrefs } from "../context/prefs";

const clamp = (v, min = 0, max = 1) => Math.min(Math.max(v, min), max);
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

const toRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const mixRgb = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/* Column-major Rz(roll) * Rx(pitch) * Ry(yaw) */
const rotation = ([pitch, yaw, roll]) => {
  const cx = Math.cos(pitch), sx = Math.sin(pitch);
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cz = Math.cos(roll), sz = Math.sin(roll);
  return [
    cz * cy - sz * sx * sy, sz * cy + cz * sx * sy, -cx * sy,
    -sz * cx, cz * cx, sx,
    cz * sy + sz * sx * cy, sz * sy - cz * sx * cy, cx * cy,
  ];
};

const INTERACTIVE = "a, button, input, textarea, label, dialog, [role='button']";

/**
 * Fixed full-screen particle field. Scroll position picks the shape, and the
 * same value drives the page accent colour so theme and content move together.
 */
const ParticleField = () => {
  const canvasRef = useRef(null);
  const { theme, reducedMotion } = usePrefs();
  const prefs = useRef({ theme, reducedMotion });
  const invalidate = useRef(() => {});

  useEffect(() => {
    prefs.current = { theme, reducedMotion };
    invalidate.current();
  }, [theme, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    const count = small ? 7000 : 15000;
    let engine = createEngine(canvas, count);

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let anchors = [];
    let progress = null;
    let frameId = 0;
    let last = performance.now();
    let time = 4;
    let slowFrames = 0;
    let paintedScene = "";
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, force: 0, active: false };
    const burst = { x: 0, y: 0, start: -10 };

    const measure = () => {
      anchors = SCENES.map((scene) => {
        const el = document.getElementById(scene.id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      engine?.resize(width, height, dpr);
      measure();
      request();
    };

    /* Continuous scene index: holds inside a chapter, blends near boundaries */
    const target = () => {
      const centre = window.scrollY + height * 0.5;
      const reach = height * 0.42;
      let value = 0;
      for (let i = 1; i < anchors.length; i += 1) {
        value += smooth(clamp((centre - (anchors[i] - reach)) / (reach * 2)));
      }
      return value;
    };

    const paintAccent = (index) => {
      const { theme: mode } = prefs.current;
      const key = `${index}:${mode}`;
      if (key === paintedScene) return;
      paintedScene = key;
      const [accent, accent2] = SCENES[index].colors[mode];
      const root = document.documentElement;
      root.style.setProperty("--accent", accent);
      root.style.setProperty("--accent-2", accent2);
      root.dataset.scene = SCENES[index].id;
      window.dispatchEvent(new CustomEvent("scenechange", { detail: SCENES[index].id }));
    };

    const render = (now) => {
      frameId = 0;
      const { theme: mode, reducedMotion: still } = prefs.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      const rawDt = now - last;
      last = now;
      if (!still) time += dt;

      const goal = target();
      if (progress === null || still) progress = still ? Math.round(goal) : goal;
      else progress += (goal - progress) * (1 - Math.exp(-dt * 4.2));

      paintAccent(clamp(Math.round(goal), 0, SCENES.length - 1));
      if (!engine) return;

      const i = clamp(Math.floor(progress), 0, SCENES.length - 1);
      const j = Math.min(i + 1, SCENES.length - 1);
      const t = clamp(progress - i);
      const a = SCENES[i];
      const b = SCENES[j];

      const ease = 1 - Math.exp(-dt * 7);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      pointer.force += ((pointer.active && !still ? 1 : 0) - pointer.force) * ease;

      const aspect = width / height;
      const narrow = width < 960;
      const fit = narrow ? Math.min(1, aspect * 1.15) : Math.min(1, aspect / 1.45);
      const place = (s) => (narrow ? [0, s.narrowY ?? 0.42] : [s.x, s.y]);
      const pa = place(a);
      const pb = place(b);

      const tilt = still ? [0, 0] : [pointer.x * 0.22, -pointer.y * 0.16];
      const orient = (shape) => {
        const [pitch, yaw, roll] = SHAPE_ROTATION[shape](time);
        return rotation([pitch + tilt[1], yaw + tilt[0], roll]);
      };

      const ca = a.colors[mode].map(toRgb);
      const cb = b.colors[mode].map(toRgb);
      const ink = mode === "light";

      engine.draw({
        from: a.shape,
        to: b.shape,
        mix: t,
        time,
        aspect,
        scale: lerp(a.scale, b.scale, t) * fit * (narrow ? 0.82 : 1),
        size: (narrow ? 3.7 : 4.1) * dpr * clamp(height / 900, 0.75, 1.35),
        alpha: lerp(narrow ? a.narrow : a.alpha, narrow ? b.narrow : b.alpha, t) * (ink ? 0.95 : 0.86),
        swirl: still ? 0 : 1,
        offset: [lerp(pa[0], pb[0], t), lerp(pa[1], pb[1], t)],
        pointer: [pointer.x, pointer.y],
        pointerForce: pointer.force,
        burst: [burst.x, burst.y, still ? 1 : clamp((time - burst.start) / 1.1)],
        rotFrom: orient(a.shape),
        rotTo: orient(b.shape),
        colorA: mixRgb(ca[0], cb[0], t),
        colorB: mixRgb(ca[1], cb[1], t),
        ink,
      });

      /* Drop resolution once if the device cannot keep up */
      if (!still) {
        slowFrames = rawDt > 28 && rawDt < 200 ? slowFrames + 1 : Math.max(slowFrames - 1, 0);
        if (slowFrames > 60 && dpr > 1) {
          dpr = 1;
          slowFrames = 0;
          engine.resize(width, height, dpr);
        }
        request();
      }
    };

    function request() {
      if (!frameId) frameId = requestAnimationFrame(render);
    }
    invalidate.current = () => {
      paintedScene = "";
      request();
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      pointer.tx = (e.clientX / width) * 2 - 1;
      pointer.ty = 1 - (e.clientY / height) * 2;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onPointerDown = (e) => {
      if (e.target.closest?.(INTERACTIVE)) return;
      burst.x = (e.clientX / width) * 2 - 1;
      burst.y = 1 - (e.clientY / height) * 2;
      burst.start = time;
    };

    /* Browsers may reclaim the GPU context, for example on a backgrounded phone */
    const onContextLost = (e) => {
      e.preventDefault();
      engine = null;
    };
    const onContextRestored = () => {
      engine = createEngine(canvas, count);
      resize();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    const observer = new ResizeObserver(() => {
      measure();
      request();
    });
    observer.observe(document.body);

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    resize();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", request);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      engine?.destroy();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="particle-field" />;
};

export default ParticleField;
