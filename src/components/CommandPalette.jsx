import { useEffect, useMemo, useRef, useState } from "react";

import { EMAIL, GITHUB, LINKEDIN, navLinks, projects } from "../constants";
import { usePrefs } from "../context/prefs";
import { downloadResume } from "../utils/resumeDownload";
import { Dialog, scrollToId } from "./ui";
import { SearchIcon } from "./icons";

const openTab = (url) => window.open(url, "_blank", "noopener,noreferrer");

const Palette = ({ close, onOpenBrief }) => {
  const { theme, toggleTheme, reducedMotion, toggleMotion } = usePrefs();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState("");
  const listRef = useRef(null);

  const commands = useMemo(() => {
    const go = (id) => () => {
      close();
      /* Wait for the dialog to release focus and the scroll lock */
      requestAnimationFrame(() => scrollToId(id));
    };
    const run = (fn) => () => {
      close();
      fn();
    };
    return [
      { group: "Quick actions", label: "30-second recruiter brief", keywords: "summary hire tldr", run: run(onOpenBrief) },
      { group: "Quick actions", label: "Download résumé", keywords: "resume cv pdf", run: run(downloadResume) },
      {
        group: "Quick actions",
        label: "Copy email address",
        keywords: "contact mail",
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            setStatus("Email copied");
          } catch {
            setStatus(EMAIL);
          }
        },
      },
      { group: "Go to", label: "Top", keywords: "home hero", run: go("top") },
      ...navLinks.map((l) => ({ group: "Go to", label: l.title, keywords: l.id, run: go(l.id) })),
      { group: "Preferences", label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme", keywords: "theme appearance mode", run: run(toggleTheme) },
      { group: "Preferences", label: reducedMotion ? "Play animations" : "Pause animations", keywords: "motion accessibility", run: run(toggleMotion) },
      { group: "Links", label: "GitHub profile", keywords: "code", run: run(() => openTab(GITHUB)) },
      { group: "Links", label: "LinkedIn profile", keywords: "social", run: run(() => openTab(LINKEDIN)) },
      ...projects.map((p) => ({
        group: "Projects",
        label: p.name,
        keywords: p.tags.join(" "),
        run: run(() => openTab(p.live || p.source)),
      })),
    ];
  }, [close, onOpenBrief, theme, toggleTheme, reducedMotion, toggleMotion]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return commands.filter((c) => {
      const haystack = `${c.label} ${c.group} ${c.keywords}`.toLowerCase();
      return terms.every((t) => haystack.includes(t));
    });
  }, [commands, query]);

  useEffect(() => {
    listRef.current?.querySelector("[aria-selected='true']")?.scrollIntoView({ block: "nearest" });
  }, [index, results]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setIndex((i) => (i + step + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[index]?.run();
    }
  };

  let group = "";

  return (
    <div className="palette">
      <div className="palette-search">
        <SearchIcon size={18} />
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search sections, projects, actions…"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[index] ? `command-${index}` : undefined}
          aria-label="Search commands"
        />
        <button type="button" className="kbd-btn" onClick={close}>Esc</button>
      </div>

      <ul id="palette-list" role="listbox" aria-label="Commands" ref={listRef}>
        {results.map((command, i) => {
          const heading = command.group !== group ? command.group : null;
          group = command.group;
          return (
            <li key={`${command.group}-${command.label}`} role="presentation">
              {heading && <p className="palette-group" role="presentation">{heading}</p>}
              <div
                id={`command-${i}`}
                role="option"
                aria-selected={i === index}
                className="palette-item"
                onPointerMove={() => setIndex(i)}
                onClick={command.run}
              >
                {command.label}
                <span aria-hidden="true">↵</span>
              </div>
            </li>
          );
        })}
      </ul>

      {results.length === 0 && <p className="palette-empty">Nothing matches “{query}”.</p>}
      <p className="palette-status" role="status">{status}</p>
    </div>
  );
};

const CommandPalette = ({ open, onClose, onOpenBrief }) => (
  <Dialog open={open} onClose={onClose} label="Command menu" className="dialog-palette">
    <Palette close={onClose} onOpenBrief={onOpenBrief} />
  </Dialog>
);

export default CommandPalette;
