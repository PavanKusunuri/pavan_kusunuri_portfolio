import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { chapters, projects, techCategories, technologies } from "../constants";
import { EASE, Eyebrow, Reveal, scrollToId, Spot, Title } from "./ui";
import { ArrowIcon } from "./icons";

const byName = Object.fromEntries(technologies.map((t) => [t.name, t]));

const evidenceFor = (name) => [
  ...chapters.flatMap((c) =>
    c.roles
      .filter((r) => r.uses.includes(name))
      .map((r) => ({ label: r.company, detail: `${c.industry} · ${r.date}`, target: c.id })),
  ),
  ...projects
    .filter((p) => p.uses.includes(name))
    .map((p) => ({ label: p.name, detail: "Project", target: "work" })),
];

const Stack = () => {
  const [selected, setSelected] = useState("React.js");
  const evidence = evidenceFor(selected);
  const tech = byName[selected];

  return (
    <section id="stack" className="section">
      <div className="shell">
        <Eyebrow index="04">Capabilities</Eyebrow>
        <Title text="Stack I ship with." accent={["ship"]} className="display" />
        <p className="section-lead muted">Pick a technology to see where it has been used.</p>

        <div className="stack-grid">
          <div className="stack-categories">
            {techCategories.map((category, c) => (
              <Reveal key={category.label} delay={c * 0.06} className="stack-category">
                <h3>{category.label}</h3>
                <p className="faint">{category.description}</p>
                <ul>
                  {category.techs.map((name) => {
                    const item = byName[name];
                    return (
                      <li key={name}>
                        <button
                          type="button"
                          className="tech"
                          aria-pressed={selected === name}
                          aria-controls="stack-evidence"
                          onClick={() => setSelected(name)}
                        >
                          {item.icon && (
                            <img
                              src={item.icon}
                              alt=""
                              loading="lazy"
                              className={item.tone}
                              onError={(e) => {
                                e.currentTarget.style.visibility = "hidden";
                              }}
                            />
                          )}
                          {name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="stack-aside">
            <Spot className="evidence" id="stack-evidence" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  {tech.icon && <img src={tech.icon} alt="" className={`evidence-icon ${tech.tone ?? ""}`} />}
                  <h3>{selected}</h3>
                  {evidence.length > 0 ? (
                    <>
                      <p className="faint">
                        Used in {evidence.length} {evidence.length === 1 ? "place" : "places"}
                      </p>
                      <ul>
                        {evidence.map((item) => (
                          <li key={item.label}>
                            <button type="button" onClick={() => scrollToId(item.target)}>
                              <span>
                                <strong>{item.label}</strong>
                                <small>{item.detail}</small>
                              </span>
                              <ArrowIcon />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="muted">Part of my core toolkit.</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </Spot>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stack;
