import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "framer-motion";

const PrefsContext = createContext(null);

const read = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Storage can be blocked; the preference then lasts for this visit only */
  }
};

/* A stored choice wins; otherwise follow the operating system, live. */
const useSystemPreference = (key, query, whenMatches, otherwise) => {
  const [value, setValue] = useState(() => {
    const stored = read(key);
    if (stored === whenMatches || stored === otherwise) return stored;
    return window.matchMedia(query).matches ? whenMatches : otherwise;
  });

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (e) => {
      if (!read(key)) setValue(e.matches ? whenMatches : otherwise);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [key, query, whenMatches, otherwise]);

  const choose = useCallback(
    (next) => {
      write(key, next);
      setValue(next);
    },
    [key],
  );

  return [value, choose];
};

export const PrefsProvider = ({ children }) => {
  const [theme, setTheme] = useSystemPreference("theme", "(prefers-color-scheme: light)", "light", "dark");
  const [motionMode, setMotion] = useSystemPreference("motion", "(prefers-reduced-motion: reduce)", "reduce", "full");
  const reducedMotion = motionMode === "reduce";

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.motion = motionMode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#07070a" : "#f2efe7");
  }, [theme, motionMode]);

  /* Circular reveal from the point that was clicked, where supported */
  const toggleTheme = useCallback(
    (event) => {
      const next = theme === "dark" ? "light" : "dark";
      if (!document.startViewTransition || reducedMotion) {
        setTheme(next);
        return;
      }
      const x = event?.clientX || window.innerWidth / 2;
      const y = event?.clientY || window.innerHeight / 2;
      const root = document.documentElement;
      root.style.setProperty("--reveal-x", `${x}px`);
      root.style.setProperty("--reveal-y", `${y}px`);
      document.startViewTransition(() => {
        root.dataset.theme = next;
        flushSync(() => setTheme(next));
      });
    },
    [theme, reducedMotion, setTheme],
  );

  const toggleMotion = useCallback(
    () => setMotion(reducedMotion ? "full" : "reduce"),
    [reducedMotion, setMotion],
  );

  const value = useMemo(
    () => ({ theme, toggleTheme, reducedMotion, toggleMotion }),
    [theme, toggleTheme, reducedMotion, toggleMotion],
  );

  return (
    <PrefsContext.Provider value={value}>
      <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>{children}</MotionConfig>
    </PrefsContext.Provider>
  );
};

export const usePrefs = () => useContext(PrefsContext);
