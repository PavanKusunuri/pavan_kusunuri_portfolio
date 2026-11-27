import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { projects } from "../constants";
import { usePrefs } from "../context/prefs";
import ProjectVisual from "./ProjectVisual";
import { Eyebrow, Magnetic, Spot, Title } from "./ui";
import { ExternalIcon, GitHubIcon } from "./icons";

/* Cards only pin when a whole card is guaranteed to fit on screen */
const STACKABLE = "(min-width: 960px) and (min-height: 720px)";

const useMedia = (query) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);
  return matches;
};

const Card = ({ project, index, total, progress, stacking }) => {
  const depth = total - 1 - index;
  const range = [index / total, 1];
  const scale = useTransform(progress, range, [1, 1 - depth * 0.035]);
  const shade = useTransform(progress, range, [0, Math.min(depth * 0.16, 0.5)]);

  return (
    <li className="work-item" style={{ "--index": index }}>
      <motion.div className="work-scale" style={stacking ? { scale } : undefined}>
        <Spot as="article" className="work-card" style={{ "--hue": project.hue }}>
          <div className="work-copy">
            <p className="mono-label">
              {String(index + 1).padStart(2, "0")} <span className="faint">· {project.type}</span>
            </p>
            <h3>{project.name}</h3>
            <p className="muted">{project.description}</p>
            <p className="work-impact">{project.impact}</p>
            <ul className="tag-row">
              {project.tags.map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>
            <div className="work-links">
              {project.live && (
                <Magnetic>
                  <a className="btn btn-primary btn-sm" href={project.live} target="_blank" rel="noopener noreferrer">
                    Visit live <span className="sr-only">: {project.name}</span> <ExternalIcon size={15} />
                  </a>
                </Magnetic>
              )}
              {project.source && (
                <Magnetic>
                  <a className="btn btn-ghost btn-sm" href={project.source} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon size={15} /> Code <span className="sr-only">for {project.name}</span>
                  </a>
                </Magnetic>
              )}
            </div>
          </div>
          <div className="work-visual">
            <ProjectVisual type={project.visual} />
          </div>
          {stacking && <motion.div aria-hidden="true" className="work-shade" style={{ opacity: shade }} />}
        </Spot>
      </motion.div>
    </li>
  );
};

const Work = () => {
  const ref = useRef(null);
  const { reducedMotion } = usePrefs();
  const fits = useMedia(STACKABLE);
  const stacking = fits && !reducedMotion;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="section">
      <div className="shell">
        <Eyebrow index="03">Selected work</Eyebrow>
        <Title text="Projects that ship." accent={["ship."]} className="display" />
        <p className="section-lead muted">Production products first, then selected engineering builds.</p>

        <ol ref={ref} className={`work-list ${stacking ? "is-stacking" : ""}`}>
          {projects.map((project, index) => (
            <Card
              key={project.name}
              project={project}
              index={index}
              total={projects.length}
              progress={scrollYProgress}
              stacking={stacking}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Work;
