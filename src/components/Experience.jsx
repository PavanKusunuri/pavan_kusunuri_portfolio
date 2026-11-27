import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { chapters } from "../constants";
import { EASE, Eyebrow, Reveal, scrollToId, Spot, Title } from "./ui";
import { PlusIcon } from "./icons";

const VISIBLE_POINTS = 3;

const Role = ({ role, primary }) => {
  const [open, setOpen] = useState(false);
  const head = role.points.slice(0, VISIBLE_POINTS);
  const rest = role.points.slice(VISIBLE_POINTS);
  const listId = `more-${role.company.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <article className={primary ? "role" : "role role-earlier"}>
      <header className="role-head">
        <span className="role-logo" style={{ background: role.logoBg }}>
          <img src={role.logo} alt="" loading="lazy" />
        </span>
        <div>
          <h3>{role.company}</h3>
          <p>{role.title}</p>
        </div>
      </header>

      <p className="mono-label">{role.date} <span className="faint">· {role.place}</span></p>
      <p className="role-summary">{role.summary}</p>

      <ul className="points">
        {head.map((point) => <li key={point}>{point}</li>)}
      </ul>

      {rest.length > 0 && (
        <>
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                id={listId}
                className="points"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {rest.map((point) => <li key={point}>{point}</li>)}
              </motion.ul>
            )}
          </AnimatePresence>
          <button
            type="button"
            className="more"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((o) => !o)}
          >
            <PlusIcon size={14} />
            {open ? "Show less" : `${rest.length} more`}
          </button>
        </>
      )}

      <ul className="tag-row" aria-label="Technologies used">
        {role.techStack.map((t) => <li key={t} className="tag">{t}</li>)}
      </ul>
    </article>
  );
};

const useScene = () => {
  const [scene, setScene] = useState(() => document.documentElement.dataset.scene);
  useEffect(() => {
    const onChange = (e) => setScene(e.detail);
    window.addEventListener("scenechange", onChange);
    return () => window.removeEventListener("scenechange", onChange);
  }, []);
  return scene;
};

const Experience = () => {
  const scene = useScene();

  return (
    <section id="experience" className="experience">
      <div className="shell experience-intro">
        <Eyebrow index="02">Experience</Eyebrow>
        <Title text="Three industries. One habit: ship it." accent={["ship", "it."]} className="display" />
      </div>

      <div
        className={`chapter-switch-track ${chapters.some((c) => c.id === scene) ? "" : "is-hidden"}`}
      >
        <div className="chapter-switch" role="group" aria-label="Jump to industry">
          {chapters.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={scene === c.id}
              onClick={() => scrollToId(c.id)}
            >
              {c.industry}
            </button>
          ))}
        </div>
      </div>

      {chapters.map((chapter, i) => (
        <div key={chapter.id} id={chapter.id} className="chapter">
          <div className="shell">
            <Reveal y={60}>
              <Spot className="chapter-card">
                <p className="chapter-label">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {chapter.industry}
                </p>
                {chapter.roles.map((role, r) => (
                  <Role key={role.company} role={role} primary={r === 0} />
                ))}
              </Spot>
            </Reveal>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Experience;
