import {
  AVAILABILITY,
  chapters,
  EDUCATION,
  EMAIL,
  GITHUB,
  LINKEDIN,
  LOCATION,
  NAME,
  NOTICE,
  projects,
  ROLE,
} from "../constants";
import { RESUME_FILENAME, RESUME_URL } from "../utils/resumeDownload";
import { Dialog, useCopy } from "./ui";
import { CheckIcon, CloseIcon, CopyIcon, DownloadIcon, MailIcon } from "./icons";

const CORE = ["React", "Next.js", "TypeScript", "Node.js", "Python / Django", "Ruby on Rails", "REST APIs", "AWS Lambda", "PostgreSQL", "MongoDB"];

const roles = chapters.flatMap((c) => c.roles.map((r) => ({ ...r, industry: c.industry })));

const summaryText = [
  `${NAME} — ${ROLE} (7+ years), ${LOCATION}`,
  `${AVAILABILITY}`,
  NOTICE,
  `Core: ${CORE.join(", ")}`,
  "",
  ...roles.map((r) => `${r.title}, ${r.company} (${r.industry}) · ${r.date}`),
  "",
  `Project: ${projects[0].name} — ${projects[0].live}`,
  `Email: ${EMAIL}`,
  `LinkedIn: ${LINKEDIN}`,
  `GitHub: ${GITHUB}`,
].join("\n");

const RecruiterBrief = ({ open, onClose }) => {
  const [copied, copy] = useCopy();

  return (
    <Dialog open={open} onClose={onClose} label="30-second recruiter brief" className="dialog-sheet">
      <div className="brief">
        <div className="brief-head">
          <div>
            <p className="eyebrow">30-second brief</p>
            <h2>{NAME}</h2>
            <p className="muted">{ROLE} · 7+ years · {LOCATION}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close brief" autoFocus>
            <CloseIcon />
          </button>
        </div>

        <p className="status-pill"><span className="status-dot" />{AVAILABILITY}</p>
        <p className="muted">{NOTICE}</p>

        <section>
          <h3>Experience</h3>
          <ol className="brief-roles">
            {roles.map((r) => (
              <li key={r.company}>
                <div>
                  <strong>{r.company}</strong>
                  <span>{r.title}</span>
                </div>
                <div>
                  <span>{r.industry}</span>
                  <span className="faint">{r.date}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h3>Core stack</h3>
          <ul className="tag-row">
            {CORE.map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
        </section>

        <section>
          <h3>Shipped independently</h3>
          <p className="muted">
            <a className="text-link" href={projects[0].live} target="_blank" rel="noopener noreferrer">
              {projects[0].name}
            </a>{" "}
            — {projects[0].impact}
          </p>
        </section>

        <section>
          <h3>Education</h3>
          <p className="muted">{EDUCATION.degree} · {EDUCATION.school} · {EDUCATION.years}</p>
        </section>

        <div className="brief-actions">
          <a className="btn btn-primary" href={RESUME_URL} download={RESUME_FILENAME}>
            <DownloadIcon /> Download résumé
          </a>
          <a className="btn btn-ghost" href={`mailto:${EMAIL}`}>
            <MailIcon /> Email
          </a>
          <button type="button" className="btn btn-ghost" onClick={() => copy(summaryText)}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span aria-live="polite">{copied ? "Copied" : "Copy summary"}</span>
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default RecruiterBrief;
