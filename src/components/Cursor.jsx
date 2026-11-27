import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import { usePrefs } from "../context/prefs";

const SPRING = { stiffness: 520, damping: 38, mass: 0.5 };

/* A soft ring that trails the native cursor. It never replaces it. */
const Cursor = () => {
  const { reducedMotion } = usePrefs();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);
  const [state, setState] = useState("idle");
  const enabled = !reducedMotion && window.matchMedia("(pointer: fine)").matches;

  useEffect(() => {
    if (!enabled) return undefined;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const over = e.target.closest?.("a, button, [role='option']");
      const typing = e.target.closest?.("input, textarea, dialog");
      setState(typing ? "hidden" : over ? "over" : "idle");
    };
    const hide = () => setState("hidden");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div aria-hidden="true" className="cursor" style={{ x: sx, y: sy }}>
      <span data-state={state} />
    </motion.div>
  );
};

export default Cursor;
