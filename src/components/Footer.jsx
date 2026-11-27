import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { NAME, ROLE } from "../constants";
import { scrollToId, useLocalTime } from "./ui";

const Footer = () => {
  const ref = useRef(null);
  const time = useLocalTime();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);

  return (
    <footer ref={ref} className="footer">
      <div className="shell footer-row">
        <p>
          <strong>{NAME}</strong>
          <span className="faint">{ROLE} · Full-Stack Developer</span>
        </p>
        <p className="mono-label">Hyderabad <span className="faint">{time} IST</span></p>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => scrollToId("top")}>
          Back to top ↑
        </button>
      </div>
      <div className="footer-mark" aria-hidden="true">
        <motion.span style={{ y }}>Kusunuri</motion.span>
      </div>
      <p className="shell faint footer-legal">© {new Date().getFullYear()} {NAME}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
