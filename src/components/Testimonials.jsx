import { testimonials } from "../constants";
import { Eyebrow, Reveal, Spot, Title } from "./ui";

const initials = (name) => name.split(" ").map((p) => p[0]).slice(0, 2).join("");

const Testimonials = () => (
  <section id="voices" className="section">
    <div className="shell">
      <Eyebrow index="05">What people say</Eyebrow>
      <Title text="From people I've shipped with." accent={["shipped"]} className="display" />
      <p className="section-lead muted">
        Notes from managers and a CTO across finance, healthcare, and SaaS.
      </p>

      <div className="voices">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1} y={50} className="voice-wrap">
            <Spot as="figure" className="voice">
              <span className="voice-mark" aria-hidden="true">“</span>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="voice-avatar" aria-hidden="true">{initials(t.name)}</span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.title} · {t.company}</small>
                </span>
              </figcaption>
            </Spot>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
