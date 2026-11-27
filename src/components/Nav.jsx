import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import { navLinks, NAME } from "../constants";
import { usePrefs } from "../context/prefs";
import { downloadResume } from "../utils/resumeDownload";
import { scrollToId } from "./ui";
import { DownloadIcon, MoonIcon, PauseIcon, PlayIcon, SearchIcon, SunIcon } from "./icons";

/* Testimonials sit between Stack and Contact and belong to the Stack tab */
const useActiveSection = () => {
  const [active, setActive] = useState("");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current = "";
      navLinks.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? "contact" : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return active;
};

const Links = ({ active, layoutId }) =>
  navLinks.map((link) => (
    <li key={link.id}>
      <a
        href={`#${link.id}`}
        aria-current={active === link.id ? "true" : undefined}
        className="nav-link"
      >
        {active === link.id && (
          <motion.span
            layoutId={layoutId}
            className="nav-active"
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          />
        )}
        <span className="relative">{link.title}</span>
      </a>
    </li>
  ));

const Nav = ({ onOpenPalette }) => {
  const active = useActiveSection();
  const { theme, toggleTheme, reducedMotion, toggleMotion } = usePrefs();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent);

  return (
    <>
      <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: progress }} />

      <header className="site-header">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("top");
          }}
        >
          <span className="brand-mark" aria-hidden="true">PK</span>
          <span className="brand-name">{NAME}</span>
        </a>

        <nav aria-label="Sections" className="nav-dock nav-desktop">
          <ul>
            <Links active={active} layoutId="nav-desktop" />
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn palette-btn"
            onClick={onOpenPalette}
            aria-label="Open command menu"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <SearchIcon />
            <kbd>{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleMotion}
            aria-label={reducedMotion ? "Play animations" : "Pause animations"}
            title={reducedMotion ? "Play animations" : "Pause animations"}
          >
            {reducedMotion ? <PlayIcon /> : <PauseIcon />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button type="button" className="btn btn-primary btn-sm resume-btn" onClick={downloadResume}>
            <DownloadIcon size={15} />
            Résumé
          </button>
        </div>
      </header>

      {/* Thumb-reach dock on small screens */}
      <nav aria-label="Sections" className="nav-dock nav-mobile">
        <ul>
          <Links active={active} layoutId="nav-mobile" />
        </ul>
      </nav>
    </>
  );
};

export default Nav;
