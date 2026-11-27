import { useCallback, useEffect, useState } from "react";

import { PrefsProvider } from "./context/prefs";
import About from "./components/About";
import CommandPalette from "./components/CommandPalette";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Nav from "./components/Nav";
import ParticleField from "./components/ParticleField";
import RecruiterBrief from "./components/RecruiterBrief";
import Stack from "./components/Stack";
import Testimonials from "./components/Testimonials";
import Work from "./components/Work";

const Page = () => {
  const [overlay, setOverlay] = useState(null);
  const close = useCallback(() => setOverlay(null), []);
  const openPalette = useCallback(() => setOverlay("palette"), []);
  const openBrief = useCallback(() => setOverlay("brief"), []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlay((o) => (o === "palette" ? null : "palette"));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /* Content renders after the browser has already looked for the URL hash */
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    /* Web fonts change section heights, so position after they have loaded */
    document.fonts.ready.then(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" }),
    );
  }, []);

  /* Closing one dialog must not clear another that has just been opened */
  const closePalette = useCallback(() => setOverlay((o) => (o === "palette" ? null : o)), []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ParticleField />
      <Nav onOpenPalette={openPalette} />
      <main id="main" tabIndex={-1}>
        <Hero onOpenBrief={openBrief} />
        <About />
        <Experience />
        <Work />
        <Marquee />
        <Stack />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={overlay === "palette"} onClose={closePalette} onOpenBrief={openBrief} />
      <RecruiterBrief open={overlay === "brief"} onClose={close} />
      <Cursor />
    </>
  );
};

const App = () => (
  <PrefsProvider>
    <Page />
  </PrefsProvider>
);

export default App;
