import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { AVAILABILITY, GITHUB, LINKEDIN } from "../constants";
import { usePrefs } from "../context/prefs";
import { RESUME_FILENAME, RESUME_URL } from "../utils/resumeDownload";
import { Magnetic, scrollToId, useLocalTime } from "./ui";
import { ArrowIcon, BoltIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from "./icons";

const LINES = ["Pavan", "Kusunuri"];
const REST = { wght: 780, wdth: 96 };
const NEAR = { wght: 260, wdth: 78 };
const RADIUS = 260;

const settings = (wght, wdth) => `"opsz" 96, "wdth" ${wdth.toFixed(1)}, "wght" ${wght.toFixed(0)}`;

/* Letters thin out around the cursor (variable-font weight and width) */
const useProximityType = (ref, disabled) => {
  useEffect(() => {
    const root = ref.current;
    if (!root || disabled || !window.matchMedia("(pointer: fine)").matches) return undefined;
    const letters = [...root.querySelectorAll("[data-letter]")];
    const amount = letters.map(() => 0);
    const pointer = { x: -9999, y: -9999 };
    let frame = 0;

    const tick = () => {
      /* Read every position before writing, to avoid layout thrash */
      const targets = letters.map((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / RADIUS);
        return t * t;
      });
      let moving = false;
      letters.forEach((el, i) => {
        const delta = targets[i] - amount[i];
        if (Math.abs(delta) > 0.002) moving = true;
        amount[i] += delta * 0.18;
        const k = amount[i];
        el.style.fontVariationSettings = settings(
          REST.wght + (NEAR.wght - REST.wght) * k,
          REST.wdth + (NEAR.wdth - REST.wdth) * k,
        );
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!frame && window.scrollY < window.innerHeight) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      letters.forEach((el) => {
        el.style.fontVariationSettings = "";
      });
    };
  }, [ref, disabled]);
};

const Industry = ({ id, children }) => (
  <button type="button" className={`industry industry-${id}`} onClick={() => scrollToId(id)}>
    {children}
  </button>
);

const Hero = ({ onOpenBrief }) => {
  const { reducedMotion } = usePrefs();
  const nameRef = useRef(null);
  const time = useLocalTime();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reducedMotion ? 0 : -90]);
  const opacity = useTransform(scrollY, [120, 620], [1, reducedMotion ? 1 : 0]);

  useProximityType(nameRef, reducedMotion);

  let letterIndex = 0;

  return (
    <section id="top" className="hero">
      <motion.div className="shell hero-inner" style={{ y, opacity }}>
        <div className="hero-meta rise" style={{ "--d": "0ms" }}>
          <p className="status-pill"><span className="status-dot" />{AVAILABILITY}</p>
          <p className="mono-label">Hyderabad <span className="faint">{time} IST</span></p>
        </div>

        <h1 ref={nameRef} className="hero-name">
          <span className="sr-only">Pavan Kusunuri</span>
          {LINES.map((line) => (
            <span key={line} className="hero-line" aria-hidden="true">
              {[...line].map((char, i) => (
                <span key={i} className="hero-letter-wrap" style={{ "--i": letterIndex++ }}>
                  <span data-letter className="hero-letter">{char}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="hero-lead rise" style={{ "--d": "450ms" }}>
          Senior full-stack engineer shipping production software for{" "}
          <Industry id="finance">finance</Industry>,{" "}
          <Industry id="health">healthcare</Industry>, and{" "}
          <Industry id="aviation">aviation</Industry>.
        </p>

        <p className="mono-label hero-stack rise" style={{ "--d": "540ms" }}>
          React · Node.js · Python / Django · TypeScript · REST APIs
        </p>

        <div className="hero-actions rise" style={{ "--d": "630ms" }}>
          <Magnetic>
            <a href="#work" className="btn btn-primary">
              See the work <ArrowIcon />
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn-ghost" href={RESUME_URL} download={RESUME_FILENAME}>
              <DownloadIcon /> Résumé
            </a>
          </Magnetic>
          <Magnetic>
            <button type="button" className="btn btn-ghost" onClick={onOpenBrief}>
              <BoltIcon /> 30-second brief
            </button>
          </Magnetic>
          <span className="hero-social">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn">
              <GitHubIcon />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn">
              <LinkedInIcon />
            </a>
          </span>
        </div>
      </motion.div>

      <motion.a href="#about" className="scroll-cue" style={{ opacity }}>
        <span className="scroll-cue-line" aria-hidden="true" />
        <span className="mono-label">Scroll</span>
      </motion.a>
    </section>
  );
};

export default Hero;
