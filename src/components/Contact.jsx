import { useRef, useState } from "react";
import { motion } from "framer-motion";

import { AVAILABILITY, EMAIL, GITHUB, LINKEDIN, NAME } from "../constants";
import { EASE, Eyebrow, Magnetic, Reveal, Spot, Title, useCopy } from "./ui";
import { ArrowIcon, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const EMPTY = { name: "", email: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = ({ name, email, message }) => ({
  name: name.trim() ? "" : "Please add your name.",
  email: EMAIL_PATTERN.test(email.trim()) ? "" : "Enter an email like name@company.com.",
  message: message.trim().length > 10 ? "" : "A little more detail, please (over 10 characters).",
});

const emailConfig = {
  service: import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
  key: import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
};

const mailto = ({ name, email, message }) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Opportunity from ${name}`)}&body=${encodeURIComponent(
    `${message}\n\n${name}\n${email}`,
  )}`;

const Field = ({ label, name, error, multiline, ...props }) => {
  const Tag = multiline ? "textarea" : "input";
  const errorId = `${name}-error`;
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <Tag
        id={`contact-${name}`}
        name={name}
        placeholder=" "
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      <label htmlFor={`contact-${name}`}>{label}</label>
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  );
};

const Contact = () => {
  const formRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [copied, copy] = useCopy();

  const errors = validate(form);
  const shown = (field) => (touched[field] ? errors[field] : "");

  const bind = (field) => ({
    name: field,
    value: form[field],
    error: shown(field),
    required: true,
    onChange: (e) => setForm((f) => ({ ...f, [field]: e.target.value })),
    onBlur: () => {
      if (form[field]) setTouched((t) => ({ ...t, [field]: true }));
    },
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    /* Hidden field that only automated form fillers complete */
    if (e.currentTarget.elements.company.value) return;

    const invalid = Object.keys(errors).find((k) => errors[k]);
    if (invalid) {
      setTouched({ name: true, email: true, message: true });
      formRef.current.elements[invalid].focus();
      return;
    }

    if (!emailConfig.service || !emailConfig.template || !emailConfig.key) {
      window.location.href = mailto(form);
      return;
    }

    setStatus("sending");
    try {
      /* Loaded on demand: smaller first load, and the library reads browser
         storage as soon as it is imported, which throws when storage is blocked */
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        emailConfig.service,
        emailConfig.template,
        {
          from_name: form.name,
          to_name: NAME,
          from_email: form.email,
          to_email: EMAIL,
          message: form.message,
        },
        emailConfig.key,
      );
      setForm(EMPTY);
      setTouched({});
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="shell contact-grid">
        <div>
          <Eyebrow index="06">Contact</Eyebrow>
          <Title text="Let's build something solid." accent={["solid."]} className="display display-xl" />
          <Reveal>
            <p className="section-lead muted">
              Open to <strong>Senior Full-Stack Engineer</strong> roles — scalable systems,
              performance work, and production delivery.
            </p>
            <p className="status-pill"><span className="status-dot" />{AVAILABILITY} · Immediate joiner</p>

            <div className="email-row">
              <a className="email-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button type="button" className="icon-btn" onClick={() => copy(EMAIL)} aria-label="Copy email address">
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
              <span role="status" className="mono-label">{copied ? "Copied" : ""}</span>
            </div>

            <div className="contact-social">
              <a className="btn btn-ghost btn-sm" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon size={15} /> LinkedIn
              </a>
              <a className="btn btn-ghost btn-sm" href={GITHUB} target="_blank" rel="noopener noreferrer">
                <GitHubIcon size={15} /> GitHub
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Spot className="contact-card">
            {status === "sent" ? (
              <motion.div
                className="sent"
                role="status"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <motion.circle cx="32" cy="32" r="29" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }} />
                  <motion.path d="M20 33l8 8 17-18" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.45, ease: EASE }} />
                </svg>
                <h3>Message sent</h3>
                <p className="muted">Thanks for reaching out. I usually respond within 24 hours.</p>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus("idle")}>
                  Send another
                </button>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate>
                <Field label="Your name" autoComplete="name" {...bind("name")} />
                <Field label="Email" type="email" autoComplete="email" {...bind("email")} />
                <Field label="Tell me about the role or opportunity" multiline rows={5} {...bind("message")} />
                <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="honeypot" />

                {status === "failed" && (
                  <p className="form-alert" role="alert">
                    That didn't send.{" "}
                    <a className="text-link" href={mailto(form)}>Send it from your email app instead</a>.
                  </p>
                )}

                <Magnetic className="w-full" strength={0.08}>
                  <button type="submit" className="btn btn-primary w-full" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Start a conversation"}
                    {status === "sending" ? <MailIcon /> : <ArrowIcon />}
                  </button>
                </Magnetic>
              </form>
            )}
          </Spot>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
