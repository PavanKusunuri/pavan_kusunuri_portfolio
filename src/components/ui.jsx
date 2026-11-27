/* Shared motion and interaction primitives */
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useSpring } from "framer-motion";

import { usePrefs } from "../context/prefs";

export const EASE = [0.16, 1, 0.3, 1];

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: "start" });
  window.history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
};

export const Reveal = ({ children, delay = 0, y = 32, className = "", as = "div", ...rest }) => {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/* Headline whose words rise out of a mask. `accent` words use the serif italic. */
export const Title = ({ text, accent = [], as: Tag = "h2", className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <Tag ref={ref} className={`title ${inView ? "is-in" : ""} ${className}`}>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="title-mask">
            <span
              className={`title-word ${accent.includes(word) ? "serif-accent" : ""}`}
              style={{ "--i": i }}
            >
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
};

export const Eyebrow = ({ index, children }) => (
  <p className="eyebrow">
    {index && <span className="eyebrow-index">{index}</span>}
    {children}
  </p>
);

const finePointer = () => window.matchMedia("(pointer: fine)").matches;

export const Magnetic = ({ children, strength = 0.25, className = "" }) => {
  const { reducedMotion } = usePrefs();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 240, damping: 16, mass: 0.4 });

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const onMove = (e) => {
    if (reducedMotion || !finePointer()) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  return (
    <motion.span
      ref={ref}
      style={reducedMotion ? undefined : { x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.span>
  );
};

/* Card whose border and surface light up under the cursor */
export const Spot = ({ as: Tag = "div", className = "", children, ...rest }) => {
  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag onPointerMove={onPointerMove} className={`card spot ${className}`} {...rest}>
      {children}
    </Tag>
  );
};

export const Counter = ({ value, suffix = "" }) => {
  const { reducedMotion } = usePrefs();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || reducedMotion) return undefined;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reducedMotion, value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {reducedMotion ? value : shown}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
};

const timeFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export const useLocalTime = () => {
  const [time, setTime] = useState(() => timeFormat.format(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setTime(timeFormat.format(new Date())), 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
};

export const useCopy = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
      return true;
    } catch {
      return false;
    }
  };

  return [copied, copy];
};

/* Native modal dialog: focus trapping and Escape come from the platform */
export const Dialog = ({ open, onClose, className = "", label, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`dialog ${className}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      {open ? children : null}
    </dialog>
  );
};
