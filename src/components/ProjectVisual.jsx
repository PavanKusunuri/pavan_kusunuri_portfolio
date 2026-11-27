/* Hand-built, animated stand-ins for each project. They illustrate the idea;
   the calculator is genuinely usable. */
import { useState } from "react";

const OPS = {
  "+": (a, b) => a + b,
  "−": (a, b) => a - b,
  "×": (a, b) => a * b,
  "÷": (a, b) => (b === 0 ? NaN : a / b),
};
const KEYS = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "C", "0", "=", "+"];
const START = { display: "0", stored: null, op: null, fresh: true };

const format = (n) => (Number.isFinite(n) ? String(parseFloat(n.toPrecision(10))) : "Error");

const reduce = (state, key) => {
  if (key === "C") return START;
  if (state.display === "Error") return reduce(START, key);

  if (/\d/.test(key)) {
    if (!state.fresh && state.display.length >= 12) return state;
    const display = state.fresh || state.display === "0" ? key : state.display + key;
    return { ...state, display, fresh: false };
  }

  const current = Number(state.display);
  const pending = state.op && !state.fresh;
  const value = pending ? OPS[state.op](state.stored, current) : current;

  if (key === "=") {
    return state.op ? { display: format(value), stored: null, op: null, fresh: true } : state;
  }
  return { display: format(value), stored: value, op: key, fresh: true };
};

const Calculator = () => {
  const [state, setState] = useState(START);
  return (
    <div className="viz-calc" role="group" aria-label="Demo calculator">
      <output aria-live="polite">
        <small>{state.op ? `${format(state.stored)} ${state.op}` : "Try it"}</small>
        {state.display}
      </output>
      <div className="viz-keys">
        {KEYS.map((key) => (
          <button
            key={key}
            type="button"
            className={/\d/.test(key) ? "" : "op"}
            aria-label={{ C: "Clear", "=": "Equals", "+": "Plus", "−": "Minus", "×": "Times", "÷": "Divide" }[key]}
            onClick={() => setState((s) => reduce(s, key))}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
};

const Site = () => (
  <div className="viz-window viz-site" aria-hidden="true">
    <div className="viz-bar"><i /><i /><i /></div>
    <div className="viz-site-stage">
      {["light", "dark"].map((mode) => (
        <div key={mode} className={`viz-page viz-page-${mode}`}>
          <b />
          <span />
          <span />
          <div><em /><em /><em /></div>
        </div>
      ))}
    </div>
  </div>
);

const Cursor = () => (
  <div className="viz-window viz-cursor" aria-hidden="true">
    <div className="viz-bar"><i /><i /><i /></div>
    <div className="viz-cursor-stage">
      <p>New<span>Life</span></p>
      <div className="viz-magnet">Hover</div>
      <div className="viz-pointer" />
    </div>
  </div>
);

const Search = () => (
  <div className="viz-window viz-search" aria-hidden="true">
    <div className="viz-field"><span>frontend engineer</span></div>
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="viz-row" style={{ "--i": i }}>
        <i />
        <div><b /><span /></div>
        <em />
      </div>
    ))}
  </div>
);

const Layers = () => (
  <div className="viz-layers" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ "--i": i }} />)}
  </div>
);

const VISUALS = { calculator: Calculator, site: Site, cursor: Cursor, search: Search, layers: Layers };

const ProjectVisual = ({ type }) => {
  const Visual = VISUALS[type];
  return Visual ? <Visual /> : null;
};

export default ProjectVisual;
