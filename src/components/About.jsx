import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { EDUCATION, services, statement, stats } from "../constants";
import { usePrefs } from "../context/prefs";
import { Counter, Eyebrow, Reveal, Spot } from "./ui";

const Word = ({ progress, range, children }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
};

/* The paragraph "reads itself" as you scroll */
const Statement = () => {
  const { reducedMotion } = usePrefs();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = statement.split(" ");

  return (
    <p ref={ref} className="statement">
      {reducedMotion
        ? statement
        : words.map((word, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {word}
            </Word>
          ))}
    </p>
  );
};

/* Small looping diagrams, one per capability */
const Diagram = ({ name }) => {
  if (name === "ownership") {
    return (
      <svg viewBox="0 0 120 56" className="diagram diagram-ownership" aria-hidden="true">
        {[8, 24, 40].map((y, i) => (
          <rect key={y} x="22" y={y} width="76" height="9" rx="4.5" style={{ "--i": i }} />
        ))}
      </svg>
    );
  }
  if (name === "api") {
    return (
      <svg viewBox="0 0 120 56" className="diagram diagram-api" aria-hidden="true">
        <rect x="4" y="16" width="24" height="24" rx="6" />
        <rect x="92" y="16" width="24" height="24" rx="6" />
        <path d="M30 23h60" className="wire" />
        <path d="M90 33H30" className="wire wire-back" />
      </svg>
    );
  }
  if (name === "cloud") {
    return (
      <svg viewBox="0 0 120 56" className="diagram diagram-cloud" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={18 + (i % 6) * 15} y={14 + Math.floor(i / 6) * 17} width="10" height="11" rx="3" style={{ "--i": i }} />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 56" className="diagram diagram-reliability" aria-hidden="true">
      <path pathLength="1" d="M4 30h26l7-14 10 28 9-22 5 8h14l6-9 6 9h29" />
    </svg>
  );
};

const About = () => (
  <section id="about" className="section">
    <div className="shell">
      <Eyebrow index="01">About</Eyebrow>
      <h2 className="sr-only">About</h2>
      <Statement />

      <div className="bento">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="bento-stat">
            <Spot className="stat">
              <span className="stat-value">
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="muted">{stat.label}</span>
            </Spot>
          </Reveal>
        ))}

        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 0.08} className="bento-service">
            <Spot className="service">
              <Diagram name={service.icon} />
              <div>
                <h3>{service.title}</h3>
                <p className="muted">{service.description}</p>
              </div>
            </Spot>
          </Reveal>
        ))}

        <Reveal className="bento-wide">
          <Spot className="education">
            <p className="eyebrow">Education</p>
            <p className="education-name">{EDUCATION.degree} · {EDUCATION.school}</p>
            <p className="faint">{EDUCATION.years}</p>
          </Spot>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
