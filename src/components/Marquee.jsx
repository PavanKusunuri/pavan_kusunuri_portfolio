import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

import { usePrefs } from "../context/prefs";

const wrap = (v) => ((v % 50) - 50) % 50;

/* A band of type that speeds up and leans with scroll velocity */
const Row = ({ words, direction }) => {
  const { reducedMotion } = usePrefs();
  const ref = useRef(null);
  const visible = useInView(ref);
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10], { clamp: true });
  const x = useTransform(offset, (v) => `${wrap(v)}%`);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || !visible) return;
    const boost = 1 + Math.min(Math.abs(velocity.get()) / 220, 9);
    offset.set(offset.get() + direction * boost * Math.min(delta, 50) * 0.0014);
  });

  return (
    <div ref={ref} className="marquee-row">
      <motion.div className="marquee-track" style={reducedMotion ? undefined : { x, skewX }}>
        {[0, 1].map((copy) => (
          <span key={copy}>
            {words.map((word) => <span key={word} className="marquee-word">{word}</span>)}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/* Decorative: the same names are listed accessibly in the stack explorer */
const Marquee = () => (
  <div className="marquee" aria-hidden="true">
    <Row direction={-1} words={["React", "Next.js", "TypeScript", "Node.js", "Python", "Django", "FastAPI", "Ruby on Rails"]} />
    <Row direction={1} words={["REST APIs", "GraphQL", "AWS Lambda", "DynamoDB", "PostgreSQL", "MongoDB", "New Relic", "Docker", "RBAC", "CI/CD"]} />
  </div>
);

export default Marquee;
